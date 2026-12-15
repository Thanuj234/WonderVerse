import WorldCommunity from "../components/dashboard/WorldCommunity";
import {
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";

import {
  Link,
  useLocation,
  useSearchParams,
} from "react-router-dom";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import {
  Users,
  UserPlus,
  UserCheck,
  UserMinus,
  Search,
  MessageCircle,
  Send,
  Check,
  CheckCheck,
  X,
  Clock,
  Sparkles,
  LoaderCircle,
  ArrowLeft,
  Globe,
  Heart,
  Inbox,
} from "lucide-react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import RightSidebar from "../components/dashboard/RightSidebar";

import {
  discoverPeople,
  getConnections,
  sendFriendRequest,
  acceptFriendRequest,
  rejectFriendRequest,
  cancelFriendRequest,
  removeConnection,
  getMessages,
  sendPrivateMessage,
  markMessagesRead,
} from "../api/connectApi";

import "../styles/connect.css";

const tabs = [
  {
    value: "DISCOVER",
    label: "Discover People",
    icon: Search,
  },
  {
    value: "REQUESTS",
    label: "Friend Requests",
    icon: UserPlus,
  },
  {
    value: "FRIENDS",
    label: "My Connections",
    icon: Users,
  },
  {
    value: "MESSAGES",
    label: "Messages",
    icon: MessageCircle,
  },
];

function ConnectAvatar({ person, size = 48 }) {

  const [failed, setFailed] = useState(false);

  const initials = (person.fullName || "Explorer")

    .split(" ")

    .filter(Boolean)

    .slice(0, 2)

    .map(word => word[0])

    .join("")

    .toUpperCase();

  useEffect(() => {

    setFailed(false);

  }, [person.profileImageUrl]);

  return (

    <div
      className="connect-avatar"
      style={{
        width: size,
        height: size,
        minWidth: size,
      }}
    >

      {person.profileImageUrl && !failed ? (

        <img
          src={person.profileImageUrl}
          alt={person.fullName}
          onError={() => setFailed(true)}
        />

      ) : (

        initials

      )}

    </div>
  );
}

function PersonDetails({ person }) {

  return (

    <div className="connect-person-details">

      <Link
        to={`/profile/${person.username}`}
        className="connect-person-name"
      >

        {person.fullName}

      </Link>

      <span>@{person.username}</span>

      {person.country && (

        <small>

          <Globe size={13} />

          {person.country}

        </small>

      )}

    </div>
  );
}

function CommonInterests({ person }) {

  if (!person.commonInterests?.length) {

    return null;
  }

  return (

    <div className="connect-interests">

      <span>

        <Sparkles size={14} />

        {person.commonInterests.length}
        {" "}common interests

      </span>

      <div className="connect-tags">

        {person.commonInterests.map(interest => (

          <small key={interest}>

            {interest}

          </small>

        ))}

      </div>

    </div>
  );
}

function EmptyState({ icon: Icon, title, description }) {

  return (

    <div className="wv-panel connect-empty">

      <Icon size={42} strokeWidth={1.4} />

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
}

export default function ConnectWorld() {

  const location = useLocation();

const [searchParams, setSearchParams] =
  useSearchParams();

const requestedTab = searchParams.get("tab");

const validTabs = [
  "DISCOVER",
  "REQUESTS",
  "FRIENDS",
  "MESSAGES",
];

const tab = validTabs.includes(requestedTab)
  ? requestedTab
  : location.pathname === "/messages"
    ? "MESSAGES"
    : "DISCOVER";

const setTab = nextTab => {

  setSearchParams(
    previous => {

      const params = new URLSearchParams(previous);

      params.set("tab", nextTab);

      return params;
    },
    { replace: true }
  );
};

  const [people, setPeople] = useState([]);

  const [connections, setConnections] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [peopleLoading, setPeopleLoading] =
    useState(true);

  const [connectionsLoading, setConnectionsLoading] =
    useState(true);

  const [peopleError, setPeopleError] = useState("");

  const [connectionsError, setConnectionsError] =
    useState("");

  const [reloadKey, setReloadKey] = useState(0);

  const [busy, setBusy] = useState(false);

  const [chatPerson, setChatPerson] = useState(null);

  const [messages, setMessages] = useState([]);

  const [messageText, setMessageText] = useState("");

  const [chatLoading, setChatLoading] = useState(false);

  const [chatError, setChatError] = useState("");

  const [sending, setSending] = useState(false);

  const [olderPage, setOlderPage] = useState(1);

  const [hasOlder, setHasOlder] = useState(false);

  const [loadingOlder, setLoadingOlder] =
    useState(false);

  const bottomRef = useRef(null);

  const chatIdRef = useRef(null);

  const messageBoxRef = useRef(null);

  const connectionRequestRef = useRef(0);

  const incoming = connections.filter(
    item =>
      item.status === "PENDING"
      && item.incoming
  );

  const outgoing = connections.filter(
    item =>
      item.status === "PENDING"
      && !item.incoming
  );

  const friends = connections.filter(
    item => item.status === "ACCEPTED"
  );

  const unread = friends.reduce(
  (total, item) =>
    total + (Number(item.unreadMessages) || 0),
  0
);

  // LOAD CONNECTIONS

  const refreshConnections = useCallback(async () => {

    const requestId =
      ++connectionRequestRef.current;

    try {

      const data = await getConnections();

      if (
        requestId === connectionRequestRef.current
      ) {

        setConnections(data);

        setConnectionsError("");
      }

    } catch {

      if (
        requestId === connectionRequestRef.current
      ) {

        setConnectionsError(
          "Unable to load connections."
        );
      }

    } finally {

      if (
        requestId === connectionRequestRef.current
      ) {

        setConnectionsLoading(false);
      }
    }

  }, []);

  useEffect(() => {

    refreshConnections();

    const interval = setInterval(
      refreshConnections,
      5000
    );

    return () => {

      clearInterval(interval);

      connectionRequestRef.current++;
    };

  }, [refreshConnections, reloadKey]);

  // DISCOVER USERS

  useEffect(() => {

    let active = true;

    setPeopleLoading(true);

    setPeopleError("");

    const timer = setTimeout(async () => {

      try {

        const data = await discoverPeople(keyword);

        if (active) {

          setPeople(data);
        }

      } catch (error) {

        if (active) {

          setPeopleError(

            error.response?.data?.message ||

            "Unable to discover people."
          );
        }

      } finally {

        if (active) {

          setPeopleLoading(false);
        }
      }

    }, 300);

    return () => {

      active = false;

      clearTimeout(timer);
    };

  }, [keyword, reloadKey]);

  // REFRESH AFTER REQUEST ACTION

  const performAction = async (
    action,
    successMessage
  ) => {

    if (busy) {

      return;
    }

    setBusy(true);

    try {

      await action();

      toast.success(successMessage);

      setReloadKey(value => value + 1);

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to complete this action."
      );

    } finally {

      setBusy(false);
    }
  };

  // OPEN A CHAT

  const openChat = person => {

    chatIdRef.current = person.id;

    setChatPerson(person);

    setMessages([]);

    setMessageText("");

    setChatError("");

    setOlderPage(1);

    setHasOlder(false);

    setChatLoading(true);

    setTab("MESSAGES");
  };

  const closeChat = () => {

    chatIdRef.current = null;

    setChatPerson(null);

    setMessages([]);

    setMessageText("");

    setChatError("");
  };

  // AUTOMATIC MESSAGE REFRESH

  useEffect(() => {

    if (
      tab !== "MESSAGES"
      || !chatPerson
    ) {

      return;
    }

    let active = true;

    let fetching = false;

    const userId = chatPerson.id;

    const loadMessages = async () => {

      if (fetching) {

        return;
      }

      fetching = true;

      try {

        const data = await getMessages(userId);

        if (!active) {

          return;
        }

        setMessages(previous => {

          const merged = new Map(

            previous.map(message => [
              message.id,
              message,
            ])
          );

          data.forEach(message => {

            merged.set(message.id, message);
          });

          return Array.from(merged.values())

            .sort((a, b) => a.id - b.id);
        });

        setChatError("");

        await markMessagesRead(userId);

        if (active) {

          refreshConnections();
        }

      } catch (error) {

        if (active) {

          setChatError(

            error.response?.data?.message ||

            "Unable to load messages."
          );
        }

      } finally {

        fetching = false;

        if (active) {

          setChatLoading(false);
        }
      }
    };

    loadMessages();

    const interval = setInterval(
      loadMessages,
      3000
    );

    return () => {

      active = false;

      clearInterval(interval);
    };

  }, [chatPerson, tab, refreshConnections]);

  // CHECK IF OLDER MESSAGES EXIST

  useEffect(() => {

    if (
      messages.length >= 50
      && olderPage === 1
    ) {

      setHasOlder(true);
    }

  }, [messages.length, olderPage]);

  // SCROLL TO LATEST MESSAGE

  const latestMessageId =
    messages[messages.length - 1]?.id;

  useEffect(() => {

    bottomRef.current?.scrollIntoView({

      behavior: "smooth",

      block: "nearest",
    });

  }, [latestMessageId, chatPerson?.id]);

  // LOAD OLDER MESSAGES

  const loadOlderMessages = async () => {

    if (!chatPerson || loadingOlder) {

      return;
    }

    const userId = chatPerson.id;

    setLoadingOlder(true);

    const box = messageBoxRef.current;

    const oldHeight = box?.scrollHeight || 0;

    const oldTop = box?.scrollTop || 0;

    try {

      const data = await getMessages(
        userId,
        olderPage
      );

      if (chatIdRef.current !== userId) {

        return;
      }

      setMessages(previous => {

        const merged = new Map(

          [...data, ...previous].map(message => [
            message.id,
            message,
          ])
        );

        return Array.from(merged.values())

          .sort((a, b) => a.id - b.id);
      });

      setOlderPage(page => page + 1);

      setHasOlder(data.length === 50);

      requestAnimationFrame(() => {

        if (
          messageBoxRef.current
          && chatIdRef.current === userId
        ) {

          messageBoxRef.current.scrollTop =

            messageBoxRef.current.scrollHeight

            - oldHeight

            + oldTop;
        }
      });

    } catch {

      toast.error("Unable to load older messages.");

    } finally {

      setLoadingOlder(false);
    }
  };

  // SEND MESSAGE

  const handleSend = async event => {

    event.preventDefault();

    const content = messageText.trim();

    if (
      !content
      || !chatPerson
      || sending
    ) {

      return;
    }

    const userId = chatPerson.id;

    setSending(true);

    try {

      const message = await sendPrivateMessage(
        userId,
        content
      );

      if (chatIdRef.current === userId) {

        setMessages(previous => {

          if (
            previous.some(
              item => item.id === message.id
            )
          ) {

            return previous;
          }

          return [...previous, message]

            .sort((a, b) => a.id - b.id);
        });

        setMessageText("");
      }

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to send message."
      );

    } finally {

      setSending(false);
    }
  };

  // FORMAT MESSAGE TIME

  const formatTime = value => {

    return new Date(value).toLocaleString(

      "en-IN",

      {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  // DISCOVER BUTTONS

  const renderPersonAction = person => {

    const current = connections.find(

      item => item.person.id === person.id
    );

    const relationship = current

      ? current.person.relationship

      : person.relationship;

    const connectionId = current

      ? current.id

      : person.connectionId;

    if (relationship === "CONNECTED") {

      return (

        <button
          className="connect-primary"
          onClick={() => openChat(person)}
        >

          <MessageCircle size={16} />

          Message

        </button>

      );
    }

    if (relationship === "OUTGOING") {

      return (

        <button
          className="connect-secondary"
          disabled={busy}
          onClick={() =>

            performAction(

              () =>
                cancelFriendRequest(connectionId),

              "Request cancelled"
            )
          }
        >

          <Clock size={16} />

          Cancel Request

        </button>

      );
    }

    if (relationship === "INCOMING") {

      return (

        <button
          className="connect-primary"
          disabled={busy}
          onClick={() =>

            performAction(

              () =>
                acceptFriendRequest(connectionId),

              "Connection accepted!"
            )
          }
        >

          <UserCheck size={16} />

          Accept Request

        </button>

      );
    }

    return (

      <button
        className="connect-primary"
        disabled={busy}
        onClick={() =>

          performAction(

            () => sendFriendRequest(person.id),

            "Friend request sent!"
          )
        }
      >

        <UserPlus size={16} />

        Connect

      </button>

    );
  };

  return (

    <div className="wv-dashboard">

      <Sidebar selectedWorld="CONNECT" />

      <div className="wv-main-layout">

        <Topbar />

        <div className="wv-dashboard-content">

          <main className="wv-feed connect-page">

            {/* HERO */}

            <motion.section
              className="connect-hero"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >

              <div>

                <span className="connect-eyebrow">

                  THE WORLD OF CONNECTIONS

                </span>

                <h1>Connect World</h1>

                <p>

                  Meet curious minds, discover shared
                  interests and build meaningful
                  friendships.

                </p>

                <button
                  className="connect-primary"
                  onClick={() => setTab("DISCOVER")}
                >

                  <UserPlus size={18} />

                  Discover People

                </button>

              </div>

              <div className="connect-hero-art">

                <Users size={95} strokeWidth={1.2} />

                <Heart
                  size={25}
                  className="connect-hero-heart"
                />

              </div>

            </motion.section>

            {/* STATISTICS */}

            <div className="connect-stats">

              <div>

                <Users size={23} />

                <strong>{friends.length}</strong>

                <span>Connections</span>

              </div>

              <div>

                <UserPlus size={23} />

                <strong>{incoming.length}</strong>

                <span>Requests</span>

              </div>

              <div>

                <MessageCircle size={23} />

                <strong>{unread}</strong>

                <span>Unread Messages</span>

              </div>

            </div>

            {/* NAVIGATION */}

            <div className="connect-tabs">

              {tabs.map(item => {

                const Icon = item.icon;

                return (

                  <button
                    key={item.value}
                    className={
                      tab === item.value
                        ? "active"
                        : ""
                    }
                    onClick={() => setTab(item.value)}
                  >

                    <Icon size={19} />

                    {item.label}

                    {item.value === "REQUESTS"
                      && incoming.length > 0 && (

                      <span className="connect-count">

                        {incoming.length}

                      </span>

                    )}

                    {item.value === "MESSAGES"
                      && unread > 0 && (

                      <span className="connect-count">

                        {unread}

                      </span>

                    )}

                  </button>

                );
              })}

            </div>

            {connectionsError && (

              <div className="wv-panel connect-error">

                {connectionsError}

                <button
                  className="connect-secondary"
                  onClick={refreshConnections}
                >

                  Retry

                </button>

              </div>

            )}

            {/* DISCOVER PEOPLE */}

            {tab === "DISCOVER" && (

              <section>

                <div className="connect-heading">

                  <h2>Discover People</h2>

                  <p>

                    Find explorers with similar interests.

                  </p>

                </div>

                <div className="connect-search">

                  <Search size={19} />

                  <input
                    type="search"
                    value={keyword}
                    maxLength={100}
                    placeholder="Search by name or username..."
                    onChange={event =>
                      setKeyword(event.target.value)
                    }
                  />

                </div>

                {peopleLoading ? (

                  <div className="wv-panel connect-empty">

                    <LoaderCircle className="spin" />

                    Discovering people...

                  </div>

                ) : peopleError ? (

                  <div className="wv-panel connect-empty">

                    <p>{peopleError}</p>

                    <button
                      className="connect-primary"
                      onClick={() =>
                        setReloadKey(value => value + 1)
                      }
                    >

                      Try Again

                    </button>

                  </div>

                ) : people.length === 0 ? (

                  <EmptyState
                    icon={Users}
                    title="No explorers found"
                    description="Try another name or register another account to connect."
                  />

                ) : (

                  <div className="connect-people-grid">

                    {people.map(person => (

                      <motion.article
                        key={person.id}
                        className="connect-person-card"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >

                        <div className="connect-person-top">

                          <ConnectAvatar
                            person={person}
                            size={55}
                          />

                          <PersonDetails person={person} />

                        </div>

                        <CommonInterests person={person} />

                        <div className="connect-card-actions">

                          {renderPersonAction(person)}

                          <Link
                            className="connect-secondary"
                            to={`/profile/${person.username}`}
                          >

                            View Profile

                          </Link>

                        </div>

                      </motion.article>

                    ))}

                  </div>

                )}

              </section>

            )}

            {/* FRIEND REQUESTS */}

            {tab === "REQUESTS" && (

              <section>

                <div className="connect-heading">

                  <h2>Incoming Requests</h2>

                  <p>People who want to connect with you.</p>

                </div>

                {connectionsLoading ? (

                  <div className="connect-empty">

                    <LoaderCircle className="spin" />

                  </div>

                ) : incoming.length === 0 ? (

                  <EmptyState
                    icon={Inbox}
                    title="No incoming requests"
                    description="New friend requests will appear here."
                  />

                ) : (

                  <div className="connect-list">

                    {incoming.map(item => (

                      <article
                        key={item.id}
                        className="connect-list-card"
                      >

                        <ConnectAvatar person={item.person} />

                        <PersonDetails person={item.person} />

                        <div className="connect-row-actions">

                          <button
                            className="connect-primary"
                            disabled={busy}
                            onClick={() =>

                              performAction(

                                () =>
                                  acceptFriendRequest(item.id),

                                "Connection accepted!"
                              )
                            }
                          >

                            <Check size={16} />

                            Accept

                          </button>

                          <button
                            className="connect-danger"
                            disabled={busy}
                            onClick={() =>

                              performAction(

                                () =>
                                  rejectFriendRequest(item.id),

                                "Request rejected"
                              )
                            }
                          >

                            <X size={16} />

                            Reject

                          </button>

                        </div>

                      </article>

                    ))}

                  </div>

                )}

                <div className="connect-heading connect-space">

                  <h2>Sent Requests</h2>

                  <p>Requests waiting for a response.</p>

                </div>

                {outgoing.length === 0 ? (

                  <EmptyState
                    icon={Clock}
                    title="No pending sent requests"
                    description="Discover people and send a connection request."
                  />

                ) : (

                  <div className="connect-list">

                    {outgoing.map(item => (

                      <article
                        key={item.id}
                        className="connect-list-card"
                      >

                        <ConnectAvatar person={item.person} />

                        <PersonDetails person={item.person} />

                        <button
                          className="connect-secondary"
                          disabled={busy}
                          onClick={() =>

                            performAction(

                              () =>
                                cancelFriendRequest(item.id),

                              "Request cancelled"
                            )
                          }
                        >

                          Cancel

                        </button>

                      </article>

                    ))}

                  </div>

                )}

              </section>

            )}

            {/* MY CONNECTIONS */}

            {tab === "FRIENDS" && (

              <section>

                <div className="connect-heading">

                  <h2>My Connections</h2>

                  <p>Your WonderVerse community.</p>

                </div>

                {friends.length === 0 ? (

                  <EmptyState
                    icon={Users}
                    title="No connections yet"
                    description="Send or accept a friend request to begin."
                  />

                ) : (

                  <div className="connect-list">

                    {friends.map(item => (

                      <article
                        key={item.id}
                        className="connect-list-card"
                      >

                        <ConnectAvatar person={item.person} />

                        <PersonDetails person={item.person} />

                        <div className="connect-row-actions">

                          <button
                            className="connect-primary"
                            onClick={() =>
                              openChat(item.person)
                            }
                          >

                            <MessageCircle size={16} />

                            Message

                          </button>

                          <button
                            className="connect-danger"
                            disabled={busy}
                            title="Remove connection"
                            onClick={() => {

                              if (
                                window.confirm(
                                  `Remove ${item.person.fullName} from your connections?`
                                )
                              ) {

                                if (
                                  chatPerson?.id
                                    === item.person.id
                                ) {

                                  closeChat();
                                }

                                performAction(

                                  () =>
                                    removeConnection(item.id),

                                  "Connection removed"
                                );
                              }
                            }}
                          >

                            <UserMinus size={16} />

                          </button>

                        </div>

                      </article>

                    ))}

                  </div>

                )}

              </section>

            )}

            {/* PRIVATE MESSAGES */}

            {tab === "MESSAGES" && (

              <section>

                <div className="connect-heading">

                  <h2>Private Messages</h2>

                  <p>

                    Conversations with your connections.

                  </p>

                </div>

                <div className="connect-chat-layout">

                  <aside className="connect-chat-list">

                    <h3>Conversations</h3>

                    {friends.length === 0 && (

                      <p className="connect-muted">

                        No connections available.

                      </p>

                    )}

                    {friends.map(item => (

                      <button
                        key={item.id}
                        className={`connect-chat-user ${
                          chatPerson?.id === item.person.id
                            ? "active"
                            : ""
                        }`}
                        onClick={() => {

                          if (
                            chatPerson?.id !== item.person.id
                          ) {

                            openChat(item.person);
                          }
                        }}
                      >

                        <ConnectAvatar
                          person={item.person}
                          size={36}
                        />

                        <div>

                          <strong>

                            {item.person.fullName}

                          </strong>

                          <small>

                            @{item.person.username}

                          </small>

                        </div>

                        {item.unreadMessages > 0 && (

                          <span className="connect-count">

                            {item.unreadMessages}

                          </span>

                        )}

                      </button>

                    ))}

                  </aside>

                  <div className="connect-chat-panel">

                    {!chatPerson ? (

                      <div className="connect-empty">

                        <MessageCircle size={45} />

                        <h3>Select a conversation</h3>

                        <p>

                          Start chatting with your friends.

                        </p>

                      </div>

                    ) : (

                      <>

                        <header className="connect-chat-header">

                          <button
                            className="connect-icon-button"
                            onClick={closeChat}
                            aria-label="Close conversation"
                          >

                            <ArrowLeft size={19} />

                          </button>

                          <ConnectAvatar
                            person={chatPerson}
                            size={38}
                          />

                          <PersonDetails person={chatPerson} />

                        </header>

                        <div
                          className="connect-messages"
                          ref={messageBoxRef}
                        >

                          {chatLoading && (

                            <div className="connect-empty">

                              <LoaderCircle className="spin" />

                            </div>

                          )}

                          {chatError && (

                            <p className="connect-error">

                              {chatError}

                            </p>

                          )}

                          {hasOlder && (

                            <button
                              className="connect-secondary"
                              disabled={loadingOlder}
                              onClick={loadOlderMessages}
                            >

                              {loadingOlder

                                ? "Loading..."

                                : "Load Older Messages"}

                            </button>

                          )}

                          {!chatLoading
                            && !chatError
                            && messages.length === 0 && (

                            <div className="connect-empty">

                              <MessageCircle size={35} />

                              <p>

                                Say hello and start
                                a conversation!

                              </p>

                            </div>

                          )}

                          {messages.map(message => (

                            <div
                              key={message.id}
                              className={`connect-message-row ${
                                message.mine
                                  ? "mine"
                                  : "theirs"
                              }`}
                            >

                              <div className="connect-message-bubble">

                                <p>{message.content}</p>

                                <small>

                                  {formatTime(message.sentAt)}

                                  {message.mine && (

                                    message.read

                                      ? <CheckCheck size={14} />

                                      : <Check size={14} />

                                  )}

                                </small>

                              </div>

                            </div>

                          ))}

                          <div ref={bottomRef} />

                        </div>

                        <form
                          className="connect-message-form"
                          onSubmit={handleSend}
                        >

                          <input
                            value={messageText}
                            maxLength={2000}
                            disabled={sending}
                            placeholder="Type a message..."
                            onChange={event =>
                              setMessageText(
                                event.target.value
                              )
                            }
                          />

                          <button
                            type="submit"
                            className="connect-primary"
                            disabled={
                              sending
                              || !messageText.trim()
                            }
                            aria-label="Send message"
                          >

                            {sending

                              ? <LoaderCircle
                                  size={18}
                                  className="spin"
                                />

                              : <Send size={18} />}

                          </button>

                        </form>

                      </>

                    )}

                  </div>

                </div>

              </section>

            )}

          <WorldCommunity world="CONNECT" />
          </main>

          <RightSidebar />

        </div>

      </div>

    </div>
  );
}