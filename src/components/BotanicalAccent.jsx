export function BrandLeafIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#1E4D3B" />
      <path
        d="M29.5 10C20 10 12.5 16.5 10.5 27.5C10.5 27.5 18 28.2 23.8 22.5C28.2 18.2 29.5 13 29.5 10Z"
        fill="#FAF8F5"
      />
      <path
        d="M10.5 30C13.2 23.8 18.2 18.8 25.8 14.4"
        stroke="#D47452"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TropicalLeafBackdrop({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M220 32C152 38 82 88 46 196C94 188 156 164 196 112C212 90 220 60 220 32Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 226C78 168 134 114 216 42"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M112 150C128 134 150 128 176 124M144 114C158 100 176 92 198 88M84 176C98 164 116 158 138 156"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
