import { useState } from "react";

import { Link } from "react-router-dom";

import {
  Pencil,
  Trash2,
  Heart,
  MessageCircle,
  Bookmark,
} from "lucide-react";

import toast from "react-hot-toast";

import Avatar from "../Avatar";

import {
  updatePost,
  deletePost,
} from "../../api/postApi";

import { worlds } from "./Sidebar";

export default function PostCard({
  post,
  onUpdated,
  onDeleted,
}) {

  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const [form, setForm] = useState({
    content: post.content,
    imageUrl: post.imageUrl || "",
    world: post.world,
  });

  const world = worlds.find(
    (item) => item.value === post.world
  );

  const handleEdit = () => {

    setForm({
      content: post.content,
      imageUrl: post.imageUrl || "",
      world: post.world,
    });

    setEditing(true);
  };

  const handleUpdate = async (event) => {

    event.preventDefault();

    setBusy(true);

    try {

      const updated = await updatePost(
        post.id,
        form
      );

      setImageFailed(false);
      setEditing(false);

      onUpdated(updated);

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

  const handleDelete = async () => {

    if (!window.confirm("Delete this experience?")) {
      return;
    }

    setBusy(true);

    try {

      await deletePost(post.id);

      onDeleted(post.id);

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

            <strong>{post.author.fullName}</strong>

            <small>
              @{post.author.username}
            </small>

          </div>

        </Link>

        {post.ownedByMe && (

          <div className="wv-post-menu">

            <button
              className="wv-icon-button"
              onClick={handleEdit}
              disabled={busy}
              aria-label="Edit post"
            >
              <Pencil size={17} />
            </button>

            <button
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

      <div className="wv-post-meta">

        <span
          className="wv-world-badge"
          style={{
            color: world?.color,
            background: `${world?.color || "#A78BFA"}18`,
          }}
        >
          {world?.name || post.world}
        </span>

        <small>
          {new Date(post.createdAt).toLocaleString()}
        </small>

      </div>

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
              disabled={busy || !form.content.trim()}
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

      <div className="wv-post-actions">

        <button disabled title="Coming next">
          <Heart size={19} />
          React
        </button>

        <button disabled title="Coming next">
          <MessageCircle size={19} />
          Comment
        </button>

        <button disabled title="Coming next">
          <Bookmark size={19} />
          Save
        </button>

      </div>

    </article>
  );
}