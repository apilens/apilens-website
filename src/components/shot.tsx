import Image from "next/image";
import type { ReactNode } from "react";

/**
 * A real screenshot of the product in a thin window frame. Children are laid
 * over the picture (pen marks, notes), positioned in percentages of it.
 */
export function Shot({
  src,
  alt,
  url,
  width = 2400,
  height = 1500,
  sizes = "(min-width: 1320px) 1200px, 92vw",
  priority,
  children,
  className,
}: {
  src: string;
  alt: string;
  url: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`relative m-0 ${className ?? ""}`}>
      <div className="overflow-hidden rounded-[10px] border border-night-line bg-night-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.65)] sm:rounded-[14px]">
        <div className="flex h-8 items-center gap-3 border-b border-night-line px-3 sm:h-9 sm:px-4">
          <span aria-hidden="true" className="flex gap-1.5">
            <i className="block h-2.5 w-2.5 rounded-full bg-[#2c2c33]" />
            <i className="block h-2.5 w-2.5 rounded-full bg-[#2c2c33]" />
            <i className="block h-2.5 w-2.5 rounded-full bg-[#2c2c33]" />
          </span>
          <span className="min-w-0 truncate font-mono text-[11px] text-snow-2 sm:text-[12px]">{url}</span>
        </div>
        <div className="relative">
          <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className="block h-auto w-full" />
        </div>
      </div>
      {children && <div className="absolute inset-x-0 bottom-0 top-8 sm:top-9">{children}</div>}
    </figure>
  );
}
