import { useState } from "react";

import {
  Image,
  Send,
  X,
} from "lucide-react";

import toast from "react-hot-toast";

import Avatar from "../Avatar";

import { useAuth } from "../../context/AuthContext";

import { createPost } from "../../api/postApi";

import { worlds } from "./Sidebar";

export default function PostComposer({
  onPostCreated,
  selectedWorld,
}) {

  const { user } = useAuth();

  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [world, setWorld] = useState("");
  const [showImage, setShowImage] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentWorld =
    world || selectedWorld || "EXPLORE";

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (!content.trim()) {

      toast.error("Write your experience first.");

      return;
    }

    setLoading(true);

    try {

      const post = await createPost({
        content: content.trim(),
        imageUrl: imageUrl.trim(),
        world: currentWorld,
      });

      setContent("");
      setImageUrl("");
      setShowImage(false);
      setWorld("");

      toast.success("Experience shared!");

      onPostCreated(post);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to create post."
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <form
      className="wv-panel wv-composer"
      onSubmit={handleSubmit}
    >

      <div className="wv-composer-input">

        <Avatar
          name={user?.fullName}
          image={
            user?.profileImageUrl ||
            user?.profileImage
          }
          size={44}
        />

        <textarea
          placeholder="What did you discover today?"
          value={content}
          onChange={(event) =>
            setContent(event.target.value)
          }
          maxLength={2000}
          rows={3}
          required
        />

      </div>

      {showImage && (

        <div className="wv-image-input">

          <input
            type="url"
            placeholder="Enter HTTPS image URL"
            value={imageUrl}
            maxLength={1000}
            onChange={(event) =>
              setImageUrl(event.target.value)
            }
          />

          <button
            type="button"
            className="wv-icon-button"
            onClick={() => {
              setImageUrl("");
              setShowImage(false);
            }}
          >
            <X size={18} />
          </button>

        </div>

      )}

      {showImage &&
        imageUrl.startsWith("https://") && (

          <img
            className="wv-post-image"
            src={imageUrl}
            alt="Post preview"
            referrerPolicy="no-referrer"
          />

        )}

      <small className="wv-character-count">
        {content.length}/2000
      </small>

      <div className="wv-composer-actions">

        <button
          type="button"
          className="wv-icon-button"
          onClick={() => setShowImage(!showImage)}
          aria-label="Add image"
        >
          <Image size={22} color="#38BDF8" />
        </button>

        <select
          value={currentWorld}
          onChange={(event) =>
            setWorld(event.target.value)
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

        <button
          type="submit"
          className="wv-primary-button"
          disabled={loading || !content.trim()}
        >

          <Send size={16} />

          {loading ? "Sharing..." : "Share"}

        </button>

      </div>

    </form>
  );
}