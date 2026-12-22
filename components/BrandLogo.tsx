import Image from "next/image";

type BrandLogoProps = {
  /**
   * "light" renders the original THS logo directly on warm ivory / vellum canvases.
   * "dark" frames the original THS logo inside a crisp warm-ivory plaque so dark navy
   * lettering remains 100% faithful and high-contrast on deep ink (#0B1324) surfaces.
   */
  variant?: "light" | "dark";
  /** Sizing preset for navbar, compact drawers/headers, and larger footer anchors. */
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-7 w-auto sm:h-8",
  md: "h-9 w-auto sm:h-10 md:h-11",
  lg: "h-12 w-auto sm:h-14",
};

export default function BrandLogo({
  variant = "light",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const isDarkSurface = variant === "dark";
  const imgClass = `${sizeClasses[size]} select-none object-contain`;

  const logoImage = (
    <Image
      src="/logo.png"
      alt="The Hacker Smith — Practical Technology Education"
      width={2172}
      height={724}
      priority
      className={imgClass}
    />
  );

  if (isDarkSurface) {
    return (
      <span
        className={`inline-flex shrink-0 items-center rounded-xl border border-guild-ivory/25 bg-guild-ivory shadow-sm ${
          size === "sm" ? "px-2.5 py-1.5" : "px-3.5 py-2"
        } ${className}`}
      >
        {logoImage}
      </span>
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      {logoImage}
    </span>
  );
}
