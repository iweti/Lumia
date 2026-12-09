type SocialIconProps = { size: number };

export function WhatsAppIcon({ size }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M12 2.5a9.4 9.4 0 0 0-8.08 14.2L2.5 21.5l4.94-1.37A9.4 9.4 0 1 0 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 7.4c-.2-.5-.4-.5-.7-.5-.9 0-1.7.8-1.7 1.9 0 1.2.6 2.4 1.7 3.7 1.4 1.7 3.4 3 5.3 3.5 1 .3 2.1-.2 2.6-1 .2-.4.3-.9.2-1.1-.1-.2-.3-.3-.6-.4l-1.9-.9c-.3-.1-.5-.1-.7.2l-.7.9c-.2.2-.4.2-.7.1a8.2 8.2 0 0 1-3-2.7c-.2-.3-.2-.5 0-.7l.6-.7c.2-.2.2-.4.1-.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ size }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.5" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}
