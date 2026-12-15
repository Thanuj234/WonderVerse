
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  Pencil,
  Trash2,
  Share2,
  ArrowRight,
} from "lucide-react";

import toast from "react-hot-toast";

import Avatar from "../Avatar";
import ImageUploader from "../ImageUploader";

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

  const [imageFailed, setImageFailed] = useState(false);

  const [imagePending, setImagePending] = useState(false);

  const [form, setForm] = useState({

    content: post.content,

    imageUrl: post.imageUrl || "",

    world: post.world,
  });

  const world = worlds.find(
    item => item.value === post.world
  );

  useEffect(() => {

    setImageFailed(false);

  }, [post.imageUrl]);

  // Format post creation time

  const formatTime = value => {

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const minutes = Math.max(
      0,
      Math.floor(
        (Date.now() - date.getTime()) / 60000
      )
    );

    if (minutes < 1) return "Just now";

    if (minutes < 60) return `${minutes}m`;

    if (minutes < 1440) {

      return `${Math.floor(minutes / 60)}h`;
    }

    if (minutes < 10080) {

      return `${Math.floor(minutes / 1440)}d`;
    }

    return date.toLocaleDateString();
  };

  // Open edit form

  const handleEdit = () => {

    setForm({

      content: post.content,

      imageUrl: post.imageUrl || "",

      world: post.world,
    });

    setImagePending(false);

    setEditing(true);
  };

  // Cancel editing

  const handleCancelEdit = () => {

    setEditing(false);

    setImagePending(false);

    setForm({

      content: post.content,

      imageUrl: post.imageUrl || "",

      world: post.world,
    });
  };

  // Update existing post

  const handleUpdate = async event => {

    event.preventDefault();

    if (!form.content.trim() || busy) return;

    if (imagePending) {

      toast.error(
        "Please complete the image upload first."
      );

      return;
    }

    setBusy(true);

    try {

      const updated = await updatePost(post.id, {

        content: form.content.trim(),

        imageUrl: form.imageUrl.trim(),

        world: form.world,
      });

      setImageFailed(false);

      setImagePending(false);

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

    if (!window.confirm("Delete this experience?")) {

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

  // Share experience

  const handleShare = async () => {

    const profileUrl = new URL(

      `/profile/${encodeURIComponent(post.author.username)}`,

      window.location.origin

    ).href;

    const text =

      `${post.author.fullName} shared on WonderVerse:\n\n` +

      post.content;

    try {

      if (navigator.share) {

        await navigator.share({

          title: "WonderVerse Experience",

          text,

          url: profileUrl,
        });

      } else if (navigator.clipboard) {

        await navigator.clipboard.writeText(

          `${text}\n\n${profileUrl}`

        );

        toast.success(
          "Experience copied to clipboard!"
        );

      } else {

        toast.error(
          "Sharing is unavailable in this browser."
        );
      }

    } catch (error) {

      if (error.name !== "AbortError") {

        toast.error("Unable to share experience.");
      }
    }
  };

  return (

    <article className="wv-panel wv-post wvr-post">

      {/* Post header */}

      <div className="wv-post-header">

        <div className="wvr-post-identity">

          <Link to={`/profile/${post.author.username}`}>

            <Avatar
              name={post.author.fullName}
              image={post.author.profileImageUrl}
              size={45}
            />

          </Link>

          <div className="wvr-author-details">

            <Link
              to={`/profile/${post.author.username}`}
              className="wvr-author-line"
            >

              <strong>

                {post.author.fullName}

              </strong>

              <small>

                @{post.author.username}

                {post.author.country
                  ? ` · ${post.author.country}`
                  : ""}

              </small>

            </Link>

            <div className="wv-post-meta">

              <span
                className="wv-world-badge"
                style={{
                  "--world-color":
                    world?.color || "#A78BFA",
                }}
              >

                {world?.name || post.world}

              </span>

              <small>

                {formatTime(post.createdAt)}

              </small>

            </div>

          </div>

        </div>

        {/* Owner actions */}

        {post.ownedByMe && (

          <div className="wv-post-menu">

            <button
              type="button"
              className="wv-icon-button"
              onClick={handleEdit}
              disabled={busy || editing}
              aria-label="Edit post"
            >

              <Pencil size={17} />

            </button>

            <button
              type="button"
              className="wv-icon-button wv-danger"
              onClick={handleDelete}
              disabled={busy || editing}
              aria-label="Delete post"
            >

              <Trash2 size={17} />

            </button>

          </div>

        )}

      </div>

      {/* Edit mode */}

      {editing ? (

        <form
          className="wv-edit-form"
          onSubmit={handleUpdate}
        >

          <textarea
            value={form.content}
            onChange={event =>

              setForm(previous => ({

                ...previous,

                content: event.target.value,
              }))
            }
            maxLength={2000}
            rows={4}
            disabled={busy}
            required
          />

          {/* Replace or remove post photograph */}

          <ImageUploader
            value={form.imageUrl}
            label="Change experience photograph"
            disabled={busy}
            onPendingChange={setImagePending}
            onChange={imageUrl =>

              setForm(previous => ({

                ...previous,

                imageUrl,
              }))
            }
          />

          {/* Select world */}

          <select
            value={form.world}
            disabled={busy}
            onChange={event =>

              setForm(previous => ({

                ...previous,

                world: event.target.value,
              }))
            }
          >

            {worlds.map(item => (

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
              onClick={handleCancelEdit}
            >

              Cancel

            </button>

            <button
              type="submit"
              className="wv-primary-button"
              disabled={
                busy ||
                imagePending ||
                !form.content.trim()
              }
            >

              {busy
                ? "Saving..."
                : imagePending
                ? "Upload photo first"
                : "Save"}

            </button>

          </div>

        </form>

      ) : (

        <>

          {/* Post content */}

          <p className="wv-post-content">

            {post.content}

          </p>

          {/* Display uploaded photograph */}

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

          {post.imageUrl && imageFailed && (

            <div className="wvr-image-unavailable">

              Photograph currently unavailable.

            </div>

          )}

        </>

      )}

      {/* Experience world integration */}

      {world && (

        <Link
          to={world.route}
          className="wvr-post-world-link"
          style={{
            "--world-color": world.color,
          }}
        >

          {post.world === "EXPLORE"
            ? "Explore this world"
            : post.world === "CURIOSITY"
            ? "Discover more"
            : `Visit ${world.name}`}

          <ArrowRight size={14} />

        </Link>

      )}

      {/* Reactions */}

      <ReactionBar
        key={`reaction-${post.id}`}
        postId={post.id}
      />

      {/* Comments */}

      <CommentSection
        key={`comment-${post.id}`}
        postId={post.id}
      />

      {/* Bookmark and share actions */}

      <div className="wv-post-actions">

        <BookmarkButton
          key={`bookmark-${post.id}`}
          postId={post.id}
          onBookmarkChanged={onBookmarkChanged}
        />

        <button
          type="button"
          onClick={handleShare}
        >

          <Share2 size={17} />

          Share

        </button>

      </div>

    </article>
  );
}
