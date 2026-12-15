import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ImagePlus,
  UploadCloud,
  X,
  CheckCircle2,
} from "lucide-react";

import toast from "react-hot-toast";

import { uploadImage } from "../api/mediaApi";

import "../styles/media.css";

export default function ImageUploader({
  value = "",
  onChange,
  onPendingChange,
  label = "Upload photograph",
  disabled = false,
}) {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {

  onPendingChange?.(Boolean(file) || uploading);

  return () => {
    onPendingChange?.(false);
  };

}, [file, uploading, onPendingChange]);
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const handleSelect = event => {
    const selected = event.target.files?.[0];

    event.target.value = "";

    if (!selected) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(selected.type)) {
      toast.error("Select a JPEG or PNG image.");
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5 MB.");
      return;
    }

    setFile(selected);
    setProgress(0);
  };

  const handleUpload = async () => {
    if (!file || uploading || disabled) return;

    setUploading(true);
    setProgress(0);

    try {
      const data = await uploadImage(
        file,
        setProgress
      );

      onChange?.(data.imageUrl);

      setFile(null);

      toast.success("Image uploaded successfully!");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Unable to upload image."
      );

    } finally {
      setUploading(false);
    }
  };

  const removeImage = () => {
    if (uploading || disabled) return;

    if (file) {
      setFile(null);
    } else {
      onChange?.("");
    }

    setProgress(0);
  };

  const displayedImage = preview || value;

  return (
    <div className="wv-media-uploader">

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleSelect}
        disabled={disabled || uploading}
        hidden
      />

      {displayedImage ? (

        <div className="wv-media-preview">

          <img
            src={displayedImage}
            alt="Selected photograph"
            referrerPolicy="no-referrer"
          />

          <button
            type="button"
            className="wv-media-remove"
            onClick={removeImage}
            disabled={uploading || disabled}
            aria-label="Remove image"
          >
            <X size={18} />
          </button>

        </div>

      ) : (

        <button
          type="button"
          className="wv-media-select"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || uploading}
        >

          <ImagePlus size={32} />

          <strong>{label}</strong>

          <span>Click to browse your device</span>

          <small>JPEG or PNG · Maximum 5 MB</small>

        </button>

      )}

      {file && (

        <div className="wv-media-file">

          <strong>{file.name}</strong>

          <small>
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </small>

        </div>

      )}

      {uploading && (

        <div className="wv-media-progress">

          <div className="wv-media-progress-label">
            <span>Uploading photograph...</span>
            <strong>{progress}%</strong>
          </div>

          <div
            className="wv-media-progress-track"
            role="progressbar"
            aria-label="Image upload progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div style={{ width: `${progress}%` }} />
          </div>

        </div>

      )}

      <div className="wv-media-actions">

        {displayedImage && (

          <button
            type="button"
            className="wv-secondary-button"
            disabled={uploading || disabled}
            onClick={() => inputRef.current?.click()}
          >
            Change image
          </button>

        )}

        {file && (

          <button
            type="button"
            className="wv-primary-button"
            onClick={handleUpload}
            disabled={uploading || disabled}
          >
            <UploadCloud size={17} />

            {uploading ? "Uploading..." : "Upload image"}
          </button>

        )}

        {!file && value && (

          <span className="wv-media-success">
            <CheckCircle2 size={16} />
            Image ready
          </span>

        )}

      </div>

    </div>
  );
}