import { useEffect, useState } from "react";

export default function Avatar({
  name = "Explorer",
  image,
  size = 48,
}) {

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image]);

  const initials = (name || "Explorer")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (

    <div
      className="user-avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.34,
      }}
    >

      {image && !failed ? (

        <img
          src={image}
          alt={`${name}'s profile`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />

      ) : (

        <span>{initials}</span>

      )}

    </div>

  );
}