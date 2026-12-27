import Image from "next/image";
import { cn } from "@/lib/utils";

// 正式ロゴ（public/HBロゴ_20251003.png）から背景透過・余白調整したヘッダー・フッター用マーク
export function BrandMark({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/hb-logo-mark.png"
      alt=""
      aria-hidden="true"
      width={256}
      height={185}
      priority={priority}
      className={cn("h-7 w-auto shrink-0 object-contain", className)}
    />
  );
}
