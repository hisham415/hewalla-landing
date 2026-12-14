// Round EU and Sudan flags, drawn inline (sharp at any size, no image request).
// Flags never mirror in right-to-left pages.
import { useId } from "react";

type Props = { code: "EU" | "SD"; size?: number; title?: string };

// Twelve five-pointed stars on a circle of radius 6.4 around (12, 12).
const STAR = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? r : r * 0.4;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");

const EU_STARS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6;
  return STAR(12 + 6.4 * Math.sin(angle), 12 - 6.4 * Math.cos(angle), 1.25);
});

export default function Flag({ code, size = 24, title }: Props) {
  const clip = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className="shrink-0"
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {code === "EU" ? (
          <>
            <rect width="24" height="24" fill="#003399" />
            {EU_STARS.map((points) => (
              <polygon key={points} points={points} fill="#FFCC00" />
            ))}
          </>
        ) : (
          <>
            <rect width="24" height="8" fill="#D21034" />
            <rect y="8" width="24" height="8" fill="#FFFFFF" />
            <rect y="16" width="24" height="8" fill="#000000" />
            <polygon points="0,0 10,12 0,24" fill="#007229" />
          </>
        )}
      </g>
      <circle cx="12" cy="12" r="11.5" fill="none" stroke="rgba(0,0,0,0.12)" />
    </svg>
  );
}
