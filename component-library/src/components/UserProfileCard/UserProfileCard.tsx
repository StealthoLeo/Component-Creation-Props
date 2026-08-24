import type React from "react";
import type { UserProfileCardProps } from "../../types";

const DEFAULT_AVATAR =
  "https://imgs.search.brave.com/JrV-ef8DyMCLDlNVbJ6pdWSeIguq2O-sS3udVHANWFs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTQv/NDYyLzU2NC9zbWFs/bC9ibHVlLXNpbGhv/dWV0dGUtZm9yLWdl/bmVyaWMtdXNlci1w/cm9maWxlLWF2YXRh/ci1wbGFjZWhvbGRl/ci1mcmVlLXZlY3Rv/ci5qcGc";

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  showEmail = false,
  showRole = false,
  onEdit,
  children,
}) => {
  return (
    <div className="card mx-auto w-96 bg-base-100 shadow-sm">
      <div className="flex">
        <div className="avatar ms-10 mt-5 flex items-center justify-center">
          <div className="aura aura-silver w-24 rounded-full">
            {user.avatarUrl}
            </div>
        </div>

        <div className="card-body items-center text-center">
          {children}
          {showEmail && <p>{user.email}</p>}
          {showRole && <p>{user.role}</p>}
        </div>
      </div>

      {onEdit && (
        <div className="card-actions mx-auto mb-5 mt-5">
          <div className="aura aura-gold">
            <button
              type="button"
              className="btn"
              onClick={() => onEdit(user.id)}
            >
              Edit Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};