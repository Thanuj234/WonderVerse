
import { useState } from "react";

import {
  Image,
  Globe,
  X,
} from "lucide-react";

import toast from "react-hot-toast";

import Avatar from "../Avatar";
import ImageUploader from "../ImageUploader";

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
  const [imagePending, setImagePending] = useState(false);

  const currentWorld =
    world || selectedWorld || "EXPLORE";

  const firstName =
    user?.fullName?.split(" ")[0] || "Explorer";

  // Remove selected photograph

  const removeImage = () => {

    setImageUrl("");
    setShowImage(false);
    setImagePending(false);
  };

  // Publish experience

  const handleSubmit = async event => {

    event.preventDefault();

    if (loading || !content.trim()) return;

    if (imagePending) {

      toast.error(
        "Please complete the image upload first."
      );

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
      setImagePending(false);
      setWorld("");

      toast.success("Experience shared!");

      onPostCreated?.(post);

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
      className="wv-panel wv-composer wvr-composer"
      onSubmit={handleSubmit}
    >

      {/* User avatar and experience input */}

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
          placeholder={`What did you discover, ${firstName}?`}
          aria-label="Write your experience"
          value={content}
          onChange={event =>
            setContent(event.target.value)
          }
          maxLength={2000}
          rows={3}
          disabled={loading}
          required
        />

      </div>

      {/* Select experience world */}

      <div className="wvr-composer-worlds">

        {worlds.map(item => (

          <button
            key={item.value}
            type="button"
            aria-pressed={
              currentWorld === item.value
            }
            className={
              currentWorld === item.value
                ? "selected"
                : ""
            }
            style={{
              "--world-color": item.color,
            }}
            disabled={loading}
            onClick={() => setWorld(item.value)}
          >

            {item.name.replace(" World", "")}

          </button>

        ))}

      </div>

      {/* Photograph upload section */}

      {showImage && (

        <div className="wvr-media-section">

          <div className="wvr-media-heading">

            <span>
              <Image size={17} />
              Add a photograph
            </span>

            <button
              type="button"
              className="wv-icon-button"
              aria-label="Remove image"
              disabled={loading}
              onClick={removeImage}
            >

              <X size={18} />

            </button>

          </div>

          <ImageUploader
            value={imageUrl}
            onChange={setImageUrl}
            onPendingChange={setImagePending}
            label="Upload your experience photograph"
            disabled={loading}
          />

        </div>

      )}

      {/* Composer actions */}

      <div className="wv-composer-actions">

        <button
          type="button"
          className="wvr-action-pill"
          aria-expanded={showImage}
          disabled={loading}
          onClick={() => {

            if (showImage) {

              removeImage();

            } else {

              setShowImage(true);
            }
          }}
        >

          <Image size={16} />

          {showImage ? "Remove photo" : "Photo"}

        </button>

        <span
          className="wvr-action-pill"
          title="Visible to signed-in WonderVerse users"
        >

          <Globe size={15} />

          Everyone

        </span>

        <small className="wv-character-count">

          {content.length}/2000

        </small>

        <button
          type="submit"
          className="wv-primary-button"
          disabled={
            loading ||
            imagePending ||
            !content.trim()
          }
        >

          {loading
            ? "Publishing..."
            : imagePending
            ? "Upload photo first"
            : "Publish"}

        </button>

      </div>

    </form>
  );
}
