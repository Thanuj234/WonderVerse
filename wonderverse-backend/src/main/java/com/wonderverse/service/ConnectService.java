package com.wonderverse.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.ConnectDto;
import com.wonderverse.entity.PrivateMessage;
import com.wonderverse.entity.User;
import com.wonderverse.entity.UserConnection;
import com.wonderverse.enums.ConnectionStatus;
import com.wonderverse.repository.PrivateMessageRepository;
import com.wonderverse.repository.UserConnectionRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class ConnectService {
    private final NotificationService notifications;

    private final UserRepository userRepository;

    private final UserConnectionRepository connectionRepository;

    private final PrivateMessageRepository messageRepository;

    private final EntityManager entityManager;

    public ConnectService(
        NotificationService notifications,
        UserRepository userRepository,
        UserConnectionRepository connectionRepository,
        PrivateMessageRepository messageRepository,
        EntityManager entityManager
    ) {
        this.notifications = notifications;

        this.userRepository = userRepository;

        this.connectionRepository = connectionRepository;

        this.messageRepository = messageRepository;

        this.entityManager = entityManager;
    }

    // DISCOVER PEOPLE

    @Transactional(readOnly = true)
    public List<ConnectDto.Person> discoverPeople(
        String email,
        String keyword
    ) {

        User me = findUser(email);

        String search = keyword == null
            ? ""
            : keyword.trim().toLowerCase(Locale.ROOT);

        if (search.length() > 100) {

            throw error(
                HttpStatus.BAD_REQUEST,
                "Search keyword is too long"
            );
        }

        List<User> users = entityManager.createQuery(
            """
            SELECT u FROM User u
            WHERE u.id <> :myId
              AND u.onboardingCompleted = true
              AND (
                LOWER(u.username) LIKE :search
                OR LOWER(u.fullName) LIKE :search
              )
            ORDER BY u.id DESC
            """,
            User.class
        )
        .setParameter("myId", me.getId())
        .setParameter("search", "%" + search + "%")
        .setMaxResults(100)
        .getResultList();

        Map<String, UserConnection> connections =
            connectionRepository
                .findUserConnections(me.getId())
                .stream()
                .collect(Collectors.toMap(
                    UserConnection::getPairKey,
                    item -> item
                ));

        return users.stream()

            .map(user -> {

                UserConnection connection =
                    connections.get(
                        pairKey(
                            me.getId(),
                            user.getId()
                        )
                    );

                return toPerson(
                    me,
                    user,
                    connection
                );
            })

            .sorted(
                Comparator.comparingInt(
                    (ConnectDto.Person person) ->
                        person.commonInterests().size()
                ).reversed()
            )

            .limit(50)

            .toList();
    }

    // SEND FRIEND REQUEST

    @Transactional
    public ConnectDto.Connection sendRequest(
        String email,
        Long receiverId
    ) {

        User me = findUser(email);

        if (me.getId().equals(receiverId)) {

            throw error(
                HttpStatus.BAD_REQUEST,
                "You cannot connect with yourself"
            );
        }

        lockUsers(me.getId(), receiverId);

        User receiver = userRepository
            .findById(receiverId)
            .orElseThrow(() ->
                error(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );

        String key = pairKey(
            me.getId(),
            receiverId
        );

        UserConnection connection =
            connectionRepository
                .findByPairKey(key)
                .orElse(null);

        if (connection != null) {

            if (
                connection.getStatus()
                    == ConnectionStatus.ACCEPTED
            ) {

                throw error(
                    HttpStatus.CONFLICT,
                    "You are already connected"
                );
            }

            if (
                connection.getStatus()
                    == ConnectionStatus.PENDING
            ) {

                throw error(
                    HttpStatus.CONFLICT,
                    "A friend request already exists"
                );
            }

        } else {

            connection = new UserConnection();

            connection.setPairKey(key);
        }

        connection.setRequester(me);

        connection.setReceiver(receiver);

        connection.setStatus(
            ConnectionStatus.PENDING
        );

        notifications.emit(receiver.getId(), me.getId(), "SOCIAL", me.getFullName()+" sent you a friend request", "/connect?tab=REQUESTS");
        return toConnection(
            me,
            connectionRepository.saveAndFlush(connection)
        );
    }

    // GET REQUESTS AND CONNECTIONS

    @Transactional(readOnly = true)
    public List<ConnectDto.Connection> getConnections(
        String email
    ) {

        User me = findUser(email);

        return connectionRepository

            .findUserConnections(me.getId())

            .stream()

            .filter(connection ->

                connection.getStatus()
                    == ConnectionStatus.PENDING

                ||

                connection.getStatus()
                    == ConnectionStatus.ACCEPTED
            )

            .map(connection ->
                toConnection(me, connection)
            )

            .toList();
    }

    // ACCEPT REQUEST

    @Transactional
    public ConnectDto.Connection acceptRequest(
        String email,
        Long connectionId
    ) {

        User me = findUser(email);

        UserConnection connection =
            findLockedConnection(connectionId);

        requirePending(connection);

        if (
            !connection.getReceiver()
                .getId()
                .equals(me.getId())
        ) {

            throw error(
                HttpStatus.FORBIDDEN,
                "Only the receiver can accept this request"
            );
        }

        connection.setStatus(
            ConnectionStatus.ACCEPTED
        );

        notifications.emit(connection.getRequester().getId(), me.getId(), "SOCIAL", me.getFullName()+" accepted your friend request", "/connect?tab=FRIENDS");
        return toConnection(
            me,
            connectionRepository.saveAndFlush(connection)
        );
    }

    // REJECT REQUEST

    @Transactional
    public void rejectRequest(
        String email,
        Long connectionId
    ) {

        User me = findUser(email);

        UserConnection connection =
            findLockedConnection(connectionId);

        requirePending(connection);

        if (
            !connection.getReceiver()
                .getId()
                .equals(me.getId())
        ) {

            throw error(
                HttpStatus.FORBIDDEN,
                "Only the receiver can reject this request"
            );
        }

        connection.setStatus(
            ConnectionStatus.REJECTED
        );

        connectionRepository.save(connection);
    }

    // CANCEL SENT REQUEST

    @Transactional
    public void cancelRequest(
        String email,
        Long connectionId
    ) {

        User me = findUser(email);

        UserConnection connection =
            findLockedConnection(connectionId);

        requirePending(connection);

        if (
            !connection.getRequester()
                .getId()
                .equals(me.getId())
        ) {

            throw error(
                HttpStatus.FORBIDDEN,
                "Only the sender can cancel this request"
            );
        }

        connection.setStatus(
            ConnectionStatus.CANCELLED
        );

        connectionRepository.save(connection);
    }

    // REMOVE CONNECTION

    @Transactional
    public void removeConnection(
        String email,
        Long connectionId
    ) {

        User me = findUser(email);

        UserConnection connection =
            findLockedConnection(connectionId);

        boolean participant =

            connection.getRequester()
                .getId()
                .equals(me.getId())

            ||

            connection.getReceiver()
                .getId()
                .equals(me.getId());

        if (!participant) {

            throw error(
                HttpStatus.FORBIDDEN,
                "You cannot remove this connection"
            );
        }

        if (
            connection.getStatus()
                != ConnectionStatus.ACCEPTED
        ) {

            throw error(
                HttpStatus.BAD_REQUEST,
                "Connection is not active"
            );
        }

        connection.setStatus(
            ConnectionStatus.REMOVED
        );

        connectionRepository.save(connection);
    }

    // SEND PRIVATE MESSAGE

    @Transactional
    public ConnectDto.Message sendMessage(
        String email,
        Long receiverId,
        ConnectDto.MessageRequest request
    ) {

        User me = findUser(email);

        UserConnection connection =
            requireLockedFriendship(
                me.getId(),
                receiverId
            );

        User receiver =
            connection.getRequester()
                .getId()
                .equals(receiverId)

            ? connection.getRequester()

            : connection.getReceiver();

        String content = request.content().trim();

        if (
            content.isEmpty()
            || content.length() > 2000
        ) {

            throw error(
                HttpStatus.BAD_REQUEST,
                "Invalid message content"
            );
        }

        PrivateMessage message =
            new PrivateMessage();

        message.setSender(me);

        message.setReceiver(receiver);

        message.setContent(content);

        message.setReadStatus(false);

        notifications.emit(receiver.getId(), me.getId(), "MESSAGES", me.getFullName()+" sent you a message", "/messages");
        return toMessage(
            me.getId(),
            messageRepository.saveAndFlush(message)
        );
    }

    // GET CONVERSATION HISTORY

    @Transactional(readOnly = true)
    public List<ConnectDto.Message> getConversation(
        String email,
        Long otherUserId,
        int page
    ) {

        User me = findUser(email);

        requireFriendship(
            me.getId(),
            otherUserId
        );

        List<ConnectDto.Message> messages =
            new ArrayList<>(

                messageRepository
                    .findConversation(
                        me.getId(),
                        otherUserId,
                        PageRequest.of(
                            Math.max(0, page),
                            50
                        )
                    )

                    .stream()

                    .map(message ->
                        toMessage(
                            me.getId(),
                            message
                        )
                    )

                    .toList()
            );

        Collections.reverse(messages);

        return messages;
    }

    // MARK MESSAGES AS READ

    @Transactional
    public void markRead(
        String email,
        Long otherUserId
    ) {

        User me = findUser(email);

        requireLockedFriendship(
            me.getId(),
            otherUserId
        );

        messageRepository.markConversationRead(
            otherUserId,
            me.getId()
        );
    }

    // TOTAL UNREAD MESSAGES FROM ACTIVE CONNECTIONS

    @Transactional(readOnly = true)
    public Map<String, Long> getUnreadCount(
        String email
    ) {

        User me = findUser(email);

        long total = connectionRepository

            .findUserConnections(me.getId())

            .stream()

            .filter(connection ->
                connection.getStatus()
                    == ConnectionStatus.ACCEPTED
            )

            .mapToLong(connection -> {

                User other = otherUser(
                    me,
                    connection
                );

                return messageRepository
                    .countBySenderIdAndReceiverIdAndReadStatusFalse(
                        other.getId(),
                        me.getId()
                    );
            })

            .sum();

        return Map.of("unread", total);
    }

    // HELPER METHODS

    private User findUser(String email) {

        return userRepository
            .findByEmail(email)

            .orElseThrow(() ->
                error(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    private String pairKey(
        Long first,
        Long second
    ) {

        return Math.min(first, second)

            + ":"

            + Math.max(first, second);
    }

    private void lockUsers(
        Long first,
        Long second
    ) {

        Long smaller = Math.min(first, second);

        Long larger = Math.max(first, second);

        User firstUser = entityManager.find(
            User.class,
            smaller,
            LockModeType.PESSIMISTIC_WRITE
        );

        User secondUser = entityManager.find(
            User.class,
            larger,
            LockModeType.PESSIMISTIC_WRITE
        );

        if (
            firstUser == null
            || secondUser == null
        ) {

            throw error(
                HttpStatus.NOT_FOUND,
                "User not found"
            );
        }
    }

    private UserConnection findLockedConnection(
        Long connectionId
    ) {

        UserConnection connection =
            entityManager.find(
                UserConnection.class,
                connectionId,
                LockModeType.PESSIMISTIC_WRITE
            );

        if (connection == null) {

            throw error(
                HttpStatus.NOT_FOUND,
                "Connection not found"
            );
        }

        return connection;
    }

    private void requirePending(
        UserConnection connection
    ) {

        if (
            connection.getStatus()
                != ConnectionStatus.PENDING
        ) {

            throw error(
                HttpStatus.BAD_REQUEST,
                "Request is no longer pending"
            );
        }
    }

    private UserConnection requireFriendship(
        Long first,
        Long second
    ) {

        UserConnection connection =
            connectionRepository

                .findByPairKey(
                    pairKey(first, second)
                )

                .orElseThrow(() ->
                    error(
                        HttpStatus.FORBIDDEN,
                        "Connect with this user first"
                    )
                );

        if (
            connection.getStatus()
                != ConnectionStatus.ACCEPTED
        ) {

            throw error(
                HttpStatus.FORBIDDEN,
                "An accepted connection is required"
            );
        }

        return connection;
    }

    private UserConnection requireLockedFriendship(
        Long first,
        Long second
    ) {

        UserConnection connection =
            entityManager.createQuery(
                """
                SELECT c FROM UserConnection c
                WHERE c.pairKey = :key
                """,
                UserConnection.class
            )

            .setParameter(
                "key",
                pairKey(first, second)
            )

            .setLockMode(
                LockModeType.PESSIMISTIC_WRITE
            )

            .getResultList()

            .stream()

            .findFirst()

            .orElseThrow(() ->
                error(
                    HttpStatus.FORBIDDEN,
                    "Connect with this user first"
                )
            );

        if (
            connection.getStatus()
                != ConnectionStatus.ACCEPTED
        ) {

            throw error(
                HttpStatus.FORBIDDEN,
                "An accepted connection is required"
            );
        }

        return connection;
    }

    private User otherUser(
        User me,
        UserConnection connection
    ) {

        return connection.getRequester()
            .getId()
            .equals(me.getId())

            ? connection.getReceiver()

            : connection.getRequester();
    }

    private List<String> commonInterests(
        User me,
        User other
    ) {

        Set<String> myInterests =
            me.getInterests()

                .stream()

                .map(interest ->
                    interest.getName()
                )

                .collect(Collectors.toSet());

        return other.getInterests()

            .stream()

            .map(interest ->
                interest.getName()
            )

            .filter(Objects::nonNull)

            .filter(myInterests::contains)

            .sorted()

            .toList();
    }

    private ConnectDto.Person toPerson(
        User me,
        User other,
        UserConnection connection
    ) {

        String relationship = "NONE";

        Long connectionId = null;

        if (connection != null) {

            connectionId = connection.getId();

            if (
                connection.getStatus()
                    == ConnectionStatus.ACCEPTED
            ) {

                relationship = "CONNECTED";

            } else if (
                connection.getStatus()
                    == ConnectionStatus.PENDING
            ) {

                relationship =
                    connection.getRequester()
                        .getId()
                        .equals(me.getId())

                    ? "OUTGOING"

                    : "INCOMING";
            }
        }

        return new ConnectDto.Person(

            other.getId(),

            other.getFullName(),

            other.getUsername(),

            other.getCountry(),

            other.getProfileImageUrl(),

            relationship,

            connectionId,

            commonInterests(me, other)
        );
    }

    private ConnectDto.Connection toConnection(
        User me,
        UserConnection connection
    ) {

        User other = otherUser(
            me,
            connection
        );

        boolean incoming =
            connection.getReceiver()
                .getId()
                .equals(me.getId());

        long unread =
            connection.getStatus()
                == ConnectionStatus.ACCEPTED

            ? messageRepository
                .countBySenderIdAndReceiverIdAndReadStatusFalse(
                    other.getId(),
                    me.getId()
                )

            : 0;

        return new ConnectDto.Connection(

            connection.getId(),

            toPerson(
                me,
                other,
                connection
            ),

            connection.getStatus(),

            incoming,

            unread,

            connection.getCreatedAt()
        );
    }

    private ConnectDto.Message toMessage(
        Long myId,
        PrivateMessage message
    ) {

        return new ConnectDto.Message(

            message.getId(),

            message.getSender().getId(),

            message.getReceiver().getId(),

            message.getContent(),

            message.getSender()
                .getId()
                .equals(myId),

            message.isReadStatus(),

            message.getSentAt()
        );
    }

    private ResponseStatusException error(
        HttpStatus status,
        String message
    ) {

        return new ResponseStatusException(
            status,
            message
        );
    }
}