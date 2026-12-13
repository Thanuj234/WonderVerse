import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  MessageCircle,
  Send,
  Pencil,
  Trash2,
  LoaderCircle,
  ChevronDown,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import toast from "react-hot-toast";

import Avatar from "../Avatar";

import { useAuth } from "../../context/AuthContext";

import {
  createComment,
  getComments,
  getCommentCount,
  updateComment,
  deleteComment,
} from "../../api/commentApi";

import "../../styles/comments.css";

export default function CommentSection({ postId }) {

  const { user } = useAuth();

  const [open, setOpen] = useState(false);

  const [comments, setComments] = useState([]);

  const [total, setTotal] = useState(null);

  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(false);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  const [page, setPage] = useState(0);

  const [hasMore, setHasMore] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [editContent, setEditContent] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  // Load initial comment count

  useEffect(() => {

    let active = true;

    getCommentCount(postId)
      .then((data) => {

        if (active) {

          setTotal(data.totalComments);

        }
      })
      .catch(() => {

        if (active) {

          setTotal(null);

        }
      });

    return () => {

      active = false;

    };

  }, [postId]);

  // Load comments when section opens

  useEffect(() => {

    if (!open) return;

    let active = true;

    const loadComments = async () => {

      setLoading(true);

      setError("");

      try {

        const data = await getComments(
          postId,
          0,
          10
        );

        if (active) {

          setComments(data.content || []);

          setTotal(data.totalElements);

          setPage(0);

          setHasMore(!data.last);
        }

      } catch (error) {

        if (active) {

          setError(
            error.response?.data?.message ||
            "Unable to load comments."
          );
        }

      } finally {

        if (active) {

          setLoading(false);

        }
      }
    };

    loadComments();

    return () => {

      active = false;

    };

  }, [postId, open, reloadKey]);

  // Reload comments after a change

  const refreshComments = () => {

    setReloadKey(
      (previous) => previous + 1
    );
  };

  // Load additional comments

  const loadMore = async () => {

    if (loading || busy || !hasMore) return;

    setLoading(true);

    try {

      const data = await getComments(
        postId,
        page + 1,
        10
      );

      setComments((previous) => {

        const existingIds = new Set(
          previous.map((item) => item.id)
        );

        const newComments =
          (data.content || []).filter(
            (item) => !existingIds.has(item.id)
          );

        return [
          ...previous,
          ...newComments,
        ];
      });

      setPage(page + 1);

      setTotal(data.totalElements);

      setHasMore(!data.last);

    } catch {

      toast.error(
        "Unable to load more comments."
      );

    } finally {

      setLoading(false);

    }
  };

  // Submit a new comment

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (!content.trim() || busy || loading) return;

    setBusy(true);

    try {

      const created = await createComment(
        postId,
        content.trim()
      );

      setComments((previous) => [
        created,
        ...previous,
      ]);

      setTotal((previous) =>
        (previous ?? 0) + 1
      );

      setContent("");

      refreshComments();

      toast.success("Comment added!");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to add comment."
      );

    } finally {

      setBusy(false);

    }
  };

  // Open comment editor

  const startEditing = (comment) => {

    setEditingId(comment.id);

    setEditContent(comment.content);
  };

  // Save updated comment

  const handleUpdate = async (event) => {

    event.preventDefault();

    if (!editContent.trim() || busy || loading) return;

    setBusy(true);

    try {

      const updated = await updateComment(
        postId,
        editingId,
        editContent.trim()
      );

      setComments((previous) =>
        previous.map((comment) =>
          comment.id === updated.id
            ? updated
            : comment
        )
      );

      setEditingId(null);

      setEditContent("");

      toast.success("Comment updated!");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to update comment."
      );

    } finally {

      setBusy(false);

    }
  };

  // Delete comment

  const handleDelete = async (commentId) => {

    if (busy || loading) return;

    if (!window.confirm("Delete this comment?")) {

      return;

    }

    setBusy(true);

    try {

      await deleteComment(
        postId,
        commentId
      );

      setComments((previous) =>
        previous.filter(
          (comment) => comment.id !== commentId
        )
      );

      setTotal((previous) =>
        Math.max(0, (previous ?? 1) - 1)
      );

      if (editingId === commentId) {

        setEditingId(null);

        setEditContent("");
      }

      refreshComments();

      toast.success("Comment deleted.");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to delete comment."
      );

    } finally {

      setBusy(false);

    }
  };

  return (

    <div className="wv-comments">

      {/* Open or close comments */}

      <button
        type="button"
        className={`wv-comment-toggle ${
          open ? "active" : ""
        }`}
        aria-expanded={open}
        disabled={busy || loading}
        onClick={() => {

          setOpen(!open);

          setEditingId(null);
        }}
      >

        <MessageCircle size={19} />

        <span>

          {total === null
            ? "Comments"
            : `${total} ${
                total === 1
                  ? "Comment"
                  : "Comments"
              }`}

        </span>

        <ChevronDown
          size={15}
          className={open ? "rotated" : ""}
        />

      </button>

      <AnimatePresence>

        {open && (

          <motion.div
            className="wv-comment-section"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
          >

            <div className="wv-comment-heading">

              <h4>Conversation</h4>

              <small>Share your perspective</small>

            </div>

            {/* Add new comment */}

            <form
              className="wv-comment-form"
              onSubmit={handleSubmit}
            >

              <Avatar
                name={user?.fullName}
                image={
                  user?.profileImageUrl ||
                  user?.profileImage
                }
                size={36}
              />

              <div className="wv-comment-input">

                <textarea
                  value={content}
                  onChange={(event) =>
                    setContent(event.target.value)
                  }
                  placeholder="Share your thoughts..."
                  rows={2}
                  maxLength={1000}
                  required
                  aria-label="Write a comment"
                />

                <small>

                  {content.length}/1000

                </small>

              </div>

              <button
                type="submit"
                className="wv-comment-send"
                disabled={
                  busy ||
                  loading ||
                  !content.trim()
                }
                aria-label="Send comment"
              >

                <Send size={18} />

              </button>

            </form>

            {/* Loading indicator */}

            {loading && comments.length === 0 && (

              <div className="wv-comment-status">

                <LoaderCircle
                  size={18}
                  className="spin"
                />

                Loading comments...

              </div>

            )}

            {/* Error message */}

            {error && (

              <div className="wv-comment-status">

                <span>{error}</span>

                <button
                  type="button"
                  onClick={refreshComments}
                  disabled={loading}
                >

                  Retry

                </button>

              </div>

            )}

            {/* Empty comments */}

            {!loading &&
              !error &&
              comments.length === 0 && (

                <div className="wv-comment-empty">

                  <MessageCircle size={28} />

                  <p>No comments yet.</p>

                  <small>

                    Start the conversation!

                  </small>

                </div>

              )}

            {/* Comment list */}

            <div className="wv-comment-list">

              {comments.map((comment) => (

                <div
                  className="wv-comment-item"
                  key={comment.id}
                >

                  <Link
                    to={`/profile/${comment.username}`}
                  >

                    <Avatar
                      name={comment.fullName}
                      image={comment.profileImageUrl}
                      size={36}
                    />

                  </Link>

                  <div className="wv-comment-bubble">

                    <div className="wv-comment-author">

                      <Link
                        to={`/profile/${comment.username}`}
                      >

                        <strong>

                          {comment.fullName}

                        </strong>

                      </Link>

                      <small>

                        {new Date(
                          comment.createdAt
                        ).toLocaleString()}

                      </small>

                    </div>

                    {editingId === comment.id ? (

                      <form
                        className="wv-comment-edit"
                        onSubmit={handleUpdate}
                      >

                        <textarea
                          value={editContent}
                          onChange={(event) =>
                            setEditContent(
                              event.target.value
                            )
                          }
                          maxLength={1000}
                          rows={3}
                          required
                          aria-label="Edit comment"
                        />

                        <div className="wv-comment-edit-actions">

                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              setEditingId(null)
                            }
                          >

                            Cancel

                          </button>

                          <button
                            type="submit"
                            disabled={
                              busy ||
                              loading ||
                              !editContent.trim()
                            }
                          >

                            Save

                          </button>

                        </div>

                      </form>

                    ) : (

                      <p>{comment.content}</p>

                    )}

                    {/* Owner controls */}

                    {comment.ownedByMe &&
                      editingId !== comment.id && (

                        <div className="wv-comment-controls">

                          <button
                            type="button"
                            disabled={busy || loading}
                            onClick={() =>
                              startEditing(comment)
                            }
                          >

                            <Pencil size={13} />

                            Edit

                          </button>

                          <button
                            type="button"
                            disabled={busy || loading}
                            onClick={() =>
                              handleDelete(comment.id)
                            }
                          >

                            <Trash2 size={13} />

                            Delete

                          </button>

                        </div>

                      )}

                    {comment.updatedAt !==
                      comment.createdAt && (

                        <small className="wv-comment-edited">

                          Edited

                        </small>

                      )}

                  </div>

                </div>

              ))}

            </div>

            {/* Pagination */}

            {hasMore && (

              <button
                type="button"
                className="wv-load-comments"
                disabled={loading || busy}
                onClick={loadMore}
              >

                {loading
                  ? "Loading..."
                  : "Load more comments"}

              </button>

            )}

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  );
}