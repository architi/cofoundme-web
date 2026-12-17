import { useState } from "react";
import { fullNameOf, initialsOf, toneFor } from "@/utils/people";

// A person's photo. If there is no photo, or it fails to load, it shows their
// initials on a theme colour instead of a broken image.
const PersonPhoto = ({
  user,
  className = "",
  textClass = "text-4xl",
  children,
}) => {
  const [failedUrl, setFailedUrl] = useState(null);
  const showImage = user?.photoUrl && failedUrl !== user.photoUrl;

  return (
    <div className={`relative overflow-hidden ${toneFor(user)} ${className}`}>
      {showImage ? (
        <img
          src={user.photoUrl}
          alt={fullNameOf(user)}
          draggable={false}
          onError={() => setFailedUrl(user.photoUrl)}
          className="h-full w-full select-none object-cover"
        />
      ) : (
        <div
          className={`grid h-full w-full place-items-center font-display font-extrabold ${textClass}`}
          aria-label={fullNameOf(user)}
        >
          {initialsOf(user)}
        </div>
      )}
      {children}
    </div>
  );
};

export default PersonPhoto;
