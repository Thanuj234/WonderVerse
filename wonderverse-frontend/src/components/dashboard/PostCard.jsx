import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  Pencil,
  Trash2,
} from "lucide-react";

import toast from "react-hot-toast";

import Avatar from "../Avatar";

import ReactionBar from "./ReactionBar";

import CommentSection from "./CommentSection";

import BookmarkButton from "./BookmarkButton";

import {
  updatePost,
  deletePost,
} from "../../api/postApi";

import { worlds } from "./Sidebar";

export default function PostCard({
  post,
  onUpdated,
  onDeleted,
  onBookmarkChanged,
}) {

  const [editing, setEditing] = useState(false);

  const [busy, setBusy] = useState(false);

  const [imageFailed, setImageFailed] =
    useState(false);

  const [form, setForm] = useState({

    content: post.content,

    imageUrl: post.imageUrl || "",

    world: post.world,
  });

  const world = worlds.find(
    (item) => item.value === post.world
  );

  useEffect(() => {

    setImageFailed(false);

  }, [post.imageUrl]);

  // Open edit form

  const handleEdit = () => {

    setForm({

      content: post.content,

      imageUrl: post.imageUrl || "",

      world: post.world,
    });

    setEditing(true);
  };

  // Update post

  const handleUpdate = async (event) => {

    event.preventDefault();

    if (!form.content.trim() || busy) return;

    setBusy(true);

    try {

      const updated = await updatePost(

        post.id,

        {

          content: form.content.trim(),

          imageUrl: form.imageUrl.trim(),

          world: form.world,
        }
      );

      setImageFailed(false);

      setEditing(false);

      onUpdated?.(updated);

      toast.success("Post updated!");

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to update post."
      );

    } finally {

      setBusy(false);
    }
  };

  // Delete post

  const handleDelete = async () => {

    if (busy) return;

    if (!window.confirm(
      "Delete this experience?"
    )) {

      return;
    }

    setBusy(true);

    try {

      await deletePost(post.id);

      onDeleted?.(post.id);

      toast.success("Post deleted.");

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to delete post."
      );

    } finally {

      setBusy(false);
    }
  };

  return (

    <article className="wv-panel wv-post">

      {/* Author information */}

      <div className="wv-post-header">

        <Link
          className="wv-post-author"
          to={`/profile/${post.author.username}`}
        >

          <Avatar
            name={post.author.fullName}
            image={post.author.profileImageUrl}
            size={45}
          />

          <div>

            <strong>
              {post.author.fullName}
            </strong>

            <small>
              @{post.author.username}
            </small>

          </div>

        </Link>

        {post.ownedByMe && (

          <div className="wv-post-menu">

            <button
              type="button"
              className="wv-icon-button"
              onClick={handleEdit}
              disabled={busy}
              aria-label="Edit post"
            >

              <Pencil size={17} />

            </button>

            <button
              type="button"
              className="wv-icon-button wv-danger"
              onClick={handleDelete}
              disabled={busy}
              aria-label="Delete post"
            >

              <Trash2 size={17} />

            </button>

          </div>

        )}

      </div>

      {/* World and date */}

      <div className="wv-post-meta">

        <span
          className="wv-world-badge"
          style={{
            color: world?.color,
            background:
              `${world?.color || "#A78BFA"}18`,
          }}
        >

          {world?.name || post.world}

        </span>

        <small>

          {new Date(
            post.createdAt
          ).toLocaleString()}

        </small>

      </div>

      {/* Edit mode */}

      {editing ? (

        <form
          className="wv-edit-form"
          onSubmit={handleUpdate}
        >

          <textarea
            value={form.content}
            onChange={(event) =>
              setForm({
                ...form,
                content: event.target.value,
              })
            }
            maxLength={2000}
            rows={4}
            required
          />

          <input
            type="url"
            placeholder="HTTPS image URL"
            value={form.imageUrl}
            maxLength={1000}
            onChange={(event) =>
              setForm({
                ...form,
                imageUrl: event.target.value,
              })
            }
          />

          <select
            value={form.world}
            onChange={(event) =>
              setForm({
                ...form,
                world: event.target.value,
              })
            }
          >

            {worlds.map((item) => (

              <option
                key={item.value}
                value={item.value}
              >

                {item.name}

              </option>

            ))}

          </select>

          <div className="wv-edit-actions">

            <button
              type="button"
              className="wv-secondary-button"
              disabled={busy}
              onClick={() => setEditing(false)}
            >

              Cancel

            </button>

            <button
              type="submit"
              className="wv-primary-button"
              disabled={
                busy || !form.content.trim()
              }
            >

              {busy ? "Saving..." : "Save"}

            </button>

          </div>

        </form>

      ) : (

        <>

          <p className="wv-post-content">

            {post.content}

          </p>

          {post.imageUrl && !imageFailed && (

            <img
              className="wv-post-image"
              src={post.imageUrl}
              alt="Shared experience"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
            />

          )}

        </>

      )}

      {/* Experience reactions */}

      <ReactionBar
        key={`reaction-${post.id}`}
        postId={post.id}
      />

      {/* Comment management */}

      <CommentSection
        key={`comment-${post.id}`}
        postId={post.id}
      />

      {/* Bookmark functionality */}

      <div className="wv-post-actions">

        <BookmarkButton
          key={`bookmark-${post.id}`}
          postId={post.id}
          onBookmarkChanged={onBookmarkChanged}
        />

      </div>

    </article>

  );
}