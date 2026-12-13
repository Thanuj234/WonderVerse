import { useEffect, useState } from "react";

import {
  Bookmark,
  BookmarkCheck,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  getBookmarkStatus,
  savePost,
  unsavePost,
} from "../../api/bookmarkApi";

import "../../styles/bookmarks.css";

export default function BookmarkButton({
  postId,
  onBookmarkChanged,
}) {

  const [saved, setSaved] = useState(false);

  const [loading, setLoading] = useState(true);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  // Load initial bookmark status

  useEffect(() => {

    let active = true;

    const loadStatus = async () => {

      setLoading(true);

      setError(false);

      try {

        const data =
          await getBookmarkStatus(postId);

        if (active) {

          setSaved(data.saved);
        }

      } catch {

        if (active) {

          setError(true);
        }

      } finally {

        if (active) {

          setLoading(false);
        }
      }
    };

    loadStatus();

    return () => {

      active = false;
    };

  }, [postId, reloadKey]);

  // Save or unsave post

  const handleBookmark = async () => {

    if (loading || busy) return;

    if (error) {

      setReloadKey(
        (previous) => previous + 1
      );

      return;
    }

    setBusy(true);

    try {

      const data = saved

        ? await unsavePost(postId)

        : await savePost(postId);

      setSaved(data.saved);

      toast.success(

        data.saved

          ? "Experience saved!"

          : "Removed from saved experiences."
      );

      onBookmarkChanged?.(
        postId,
        data.saved,
        data.totalSaved
      );

    } catch (error) {

      toast.error(

        error.response?.data?.message ||

        "Unable to update bookmark."
      );

    } finally {

      setBusy(false);
    }
  };

  return (

    <button
      type="button"
      className={`wv-bookmark-button ${
        saved ? "saved" : ""
      }`}
      disabled={loading || busy}
      aria-pressed={saved}
      onClick={handleBookmark}
      title={
        saved
          ? "Remove from saved experiences"
          : "Save this experience"
      }
    >

      {loading || busy ? (

        <LoaderCircle
          size={19}
          className="spin"
        />

      ) : saved ? (

        <BookmarkCheck size={19} />

      ) : (

        <Bookmark size={19} />

      )}

      <span>

        {loading

          ? "Loading..."

          : error

          ? "Retry bookmark"

          : saved

          ? "Saved"

          : "Save"}

      </span>

    </button>

  );
}