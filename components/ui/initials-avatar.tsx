const AVATAR_TONES = [
  "bg-brand-secondary/15 text-brand-secondary-hover",
  "bg-brand-primary/10 text-brand-primary",
  "bg-brand-tertiary-soft text-brand-tertiary-fg",
  "bg-brand-primary text-white",
  "bg-brand-secondary text-white",
  "bg-brand-tertiary text-brand-primary",
] as const;

const AVATAR_SIZES = {
  sm: "size-7 text-xs",
  md: "size-10 text-xs",
  lg: "size-16 text-lg",
} as const;

/** Stable tone for a name, so the same person always gets the same color. */
function avatarTone(name: string): string {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

function initialsOf(fullName: string): string {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

export interface InitialsAvatarProps {
  readonly fullName: string;
  readonly photoUrl?: string | null;
  readonly size?: keyof typeof AVATAR_SIZES;
}

/** Profile photo, or the person's initials on a brand color picked from their name. */
export function InitialsAvatar({ fullName, photoUrl, size = "md" }: InitialsAvatarProps) {
  const sizeClass = AVATAR_SIZES[size];

  if (photoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl}
        alt={fullName}
        className={`${sizeClass} shrink-0 rounded-full border border-brand-primary/10 object-cover`}
      />
    );
  }

  return (
    <div
      aria-label={fullName}
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full font-semibold ${avatarTone(fullName)}`}
    >
      {initialsOf(fullName)}
    </div>
  );
}
