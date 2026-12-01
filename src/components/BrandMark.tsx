interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 36 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="32" height="8" rx="1" fill="#3B9E22" />
      <rect x="2" y="13" width="8.5" height="21" rx="1" fill="#3B9E22" />
      <rect x="13.75" y="13" width="8.5" height="21" rx="1" fill="#3B9E22" />
      <rect x="25.5" y="13" width="8.5" height="21" rx="1" fill="#3B9E22" />
    </svg>
  );
}
