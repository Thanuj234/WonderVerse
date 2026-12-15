import { useState } from "react";

import { X, Share2 } from "lucide-react";

import toast from "react-hot-toast";

import ImageUploader from "../ImageUploader";

import { createPost } from "../../api/postApi";

export default function ShareDestinationModal({
  destination,
  onClose,
}) {

  const [content, setContent] = useState(
    `I discovered ${destination.name} in ` +
    `${destination.countryName} through WonderVerse!`
  );

  const [imageUrl, setImageUrl] = useState("");

  const [imagePending, setImagePending] = useState(false);

  const [busy, setBusy] = useState(false);

  const handleShare = async event => {

    event.preventDefault();

    if (busy || imagePending || !content.trim()) return;

    setBusy(true);

    try {

      await createPost({
        content: content.trim(),
        imageUrl,
        world: "EXPLORE",
      });

      toast.success("Discovery shared to your feed!");

      onClose();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to share discovery."
      );

    } finally {
      setBusy(false);
    }
  };

  return (

    <div className="ex-modal-overlay">

      <form
        className="ex-share-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Share destination"
        onSubmit={handleShare}
      >

        <div className="ex-modal-header">

          <h2>

            <Share2 size={22} />

            Share your discovery

          </h2>

          <button
            type="button"
            className="wv-icon-button"
            onClick={onClose}
            disabled={busy || imagePending}
            aria-label="Close"
          >

            <X size={20} />

          </button>

        </div>

        <div className="ex-share-place">

          <strong>{destination.name}</strong>

          <small>{destination.countryName}</small>

        </div>

        <textarea
          value={content}
          onChange={event => setContent(event.target.value)}
          maxLength={2000}
          rows={5}
          disabled={busy}
          required
        />

        <ImageUploader
          value={imageUrl}
          onChange={setImageUrl}
          onPendingChange={setImagePending}
          label="Attach your own photograph"
          disabled={busy}
        />

        <button
          type="submit"
          className="wv-primary-button"
          disabled={
            busy || imagePending || !content.trim()
          }
        >

          {busy ? "Sharing..." : "Share to WonderVerse"}

        </button>

      </form>

    </div>
  );
}