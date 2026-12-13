package com.wonderverse.service;

import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.BookmarkResponse;
import com.wonderverse.dto.PostResponse;
import com.wonderverse.dto.UserSummaryResponse;
import com.wonderverse.entity.Post;
import com.wonderverse.entity.PostBookmark;
import com.wonderverse.entity.User;
import com.wonderverse.enums.WorldType;
import com.wonderverse.repository.PostBookmarkRepository;
import com.wonderverse.repository.PostRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class BookmarkService {

    private final PostBookmarkRepository bookmarkRepository;

    private final PostRepository postRepository;

    private final UserRepository userRepository;

    private final EntityManager entityManager;

    public BookmarkService(
            PostBookmarkRepository bookmarkRepository,
            PostRepository postRepository,
            UserRepository userRepository,
            EntityManager entityManager) {

        this.bookmarkRepository = bookmarkRepository;

        this.postRepository = postRepository;

        this.userRepository = userRepository;

        this.entityManager = entityManager;
    }

    // 1. Save an experience

    @Transactional
    public BookmarkResponse savePost(
            Long postId,
            String email) {

        Post post = lockPost(postId);

        User user = findUser(email);

        boolean alreadySaved =
            bookmarkRepository.existsByUserIdAndPostId(
                user.getId(),
                postId
            );

        if (!alreadySaved) {

            PostBookmark bookmark =
                new PostBookmark();

            bookmark.setUser(user);

            bookmark.setPost(post);

            bookmarkRepository.saveAndFlush(
                bookmark
            );
        }

        return new BookmarkResponse(

            postId,

            true,

            bookmarkRepository.countByUserId(
                user.getId()
            )
        );
    }

    // 2. Remove saved experience

    @Transactional
    public BookmarkResponse unsavePost(
            Long postId,
            String email) {

        lockPost(postId);

        User user = findUser(email);

        bookmarkRepository
            .findByUserIdAndPostId(
                user.getId(),
                postId
            )
            .ifPresent(
                bookmarkRepository::delete
            );

        bookmarkRepository.flush();

        return new BookmarkResponse(

            postId,

            false,

            bookmarkRepository.countByUserId(
                user.getId()
            )
        );
    }

    // 3. Check bookmark status

    @Transactional(readOnly = true)
    public BookmarkResponse getBookmarkStatus(
            Long postId,
            String email) {

        if (!postRepository.existsById(postId)) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Post not found"
            );
        }

        User user = findUser(email);

        boolean saved =
            bookmarkRepository.existsByUserIdAndPostId(
                user.getId(),
                postId
            );

        return new BookmarkResponse(

            postId,

            saved,

            bookmarkRepository.countByUserId(
                user.getId()
            )
        );
    }

    // 4. Retrieve current user's saved posts

    @Transactional(readOnly = true)
    public Page<PostResponse> getSavedPosts(
            String email,
            WorldType world,
            int page,
            int size) {

        User user = findUser(email);

        if (page < 0 || size < 1 || size > 50) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid pagination values"
            );
        }

        PageRequest pageable =
            PageRequest.of(page, size);

        Page<PostBookmark> bookmarks;

        if (world == null) {

            bookmarks = bookmarkRepository
                .findByUserIdOrderByCreatedAtDescIdDesc(
                    user.getId(),
                    pageable
                );

        } else {

            bookmarks = bookmarkRepository
                .findByUserIdAndPostWorldOrderByCreatedAtDescIdDesc(
                    user.getId(),
                    world,
                    pageable
                );
        }

        return bookmarks.map(bookmark ->
            mapToPostResponse(
                bookmark.getPost(),
                user.getId()
            )
        );
    }

    // 5. Retrieve total saved experiences

    @Transactional(readOnly = true)
    public Map<String, Long> getSavedCount(
            String email) {

        User user = findUser(email);

        return Map.of(

            "totalSaved",

            bookmarkRepository.countByUserId(
                user.getId()
            )
        );
    }

    // Find authenticated user

    private User findUser(String email) {

        return userRepository.findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    // Lock post during bookmark changes

    private Post lockPost(Long postId) {

        Post post = entityManager.find(

            Post.class,

            postId,

            LockModeType.PESSIMISTIC_WRITE
        );

        if (post == null) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Post not found"
            );
        }

        return post;
    }

    // Convert saved post to existing PostResponse

    private PostResponse mapToPostResponse(
            Post post,
            Long currentUserId) {

        User author = post.getUser();

        UserSummaryResponse authorResponse =
            new UserSummaryResponse(

                author.getId(),

                author.getFullName(),

                author.getUsername(),

                author.getCountry(),

                author.getProfileImageUrl()
            );

        return new PostResponse(

            post.getId(),

            authorResponse,

            post.getContent(),

            post.getImageUrl(),

            post.getWorld(),

            post.getCreatedAt(),

            post.getUpdatedAt(),

            author.getId().equals(currentUserId)
        );
    }
}