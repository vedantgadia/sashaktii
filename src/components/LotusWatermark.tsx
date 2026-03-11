import { cn } from "@/lib/utils";
import lotusWatermark from "@/assets/lotus-watermark.png";

interface LotusWatermarkProps {
  className?: string;
}

const LotusWatermark = ({ className }: LotusWatermarkProps) => (
  <img
    src={lotusWatermark}
    alt=""
    aria-hidden="true"
    className={cn("pointer-events-none select-none object-contain", className)}
  />
);

export default LotusWatermark;
