import { cn } from "@/lib/utils";

interface LotusWatermarkProps {
  className?: string;
}

/**
 * Crisp SVG lotus watermark matching the SaShaktii brand lotus.
 * Use as a decorative background element with opacity and pointer-events-none.
 */
const LotusWatermark = ({ className }: LotusWatermarkProps) => (
  <svg
    viewBox="0 0 200 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("pointer-events-none select-none", className)}
    aria-hidden="true"
  >
    {/* Left leaf */}
    <path
      d="M10 85 C30 60, 60 55, 80 70 C60 80, 35 85, 10 85Z"
      fill="currentColor"
      className="text-accent"
      opacity="0.9"
    />
    {/* Right leaf */}
    <path
      d="M190 85 C170 60, 140 55, 120 70 C140 80, 165 85, 190 85Z"
      fill="currentColor"
      className="text-accent"
      opacity="0.9"
    />
    {/* Left petal */}
    <path
      d="M65 75 C60 45, 75 15, 90 10 C85 30, 80 55, 80 70Z"
      fill="currentColor"
      className="text-secondary"
      opacity="0.85"
    />
    {/* Center-left petal */}
    <path
      d="M82 68 C80 38, 90 10, 100 2 C100 25, 95 50, 90 65Z"
      fill="currentColor"
      className="text-secondary"
      opacity="0.9"
    />
    {/* Center-right petal */}
    <path
      d="M118 68 C120 38, 110 10, 100 2 C100 25, 105 50, 110 65Z"
      fill="currentColor"
      className="text-secondary"
      opacity="0.9"
    />
    {/* Right petal */}
    <path
      d="M135 75 C140 45, 125 15, 110 10 C115 30, 120 55, 120 70Z"
      fill="currentColor"
      className="text-secondary"
      opacity="0.85"
    />
    {/* Center dot */}
    <ellipse
      cx="100"
      cy="58"
      rx="4"
      ry="5"
      fill="currentColor"
      className="text-accent"
      opacity="0.7"
    />
  </svg>
);

export default LotusWatermark;
