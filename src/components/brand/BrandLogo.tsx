import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
  href?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  href = "/",
}: BrandLogoProps) {
  const isLight = variant === "light";
  const boxSize =
    size === "sm" ? "h-8 w-8" : "h-8 w-8 sm:h-9 sm:w-9";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-none min-w-0"
      aria-label="YPR GROUPS Home"
    >
      <span
        className={`${boxSize} relative shrink-0 flex items-center justify-center border transition-colors duration-300 ${
          isLight
            ? "bg-[#FFFFFF] border-[#FFFFFF]/30 text-[#4B3828]"
            : "bg-[#4B3828] border-[#4B3828] text-[#FFFFFF] group-hover:bg-[#806448] group-hover:border-[#806448]"
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          className="h-4 w-4 sm:h-5 sm:w-5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 9L18 19.5L28 9"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <path
            d="M18 19.5V28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <path
            d="M10 28H26"
            stroke={isLight ? "#806448" : "#F5F2EC"}
            strokeWidth="1.4"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none min-w-0">
        <span
          className={`font-serif text-base sm:text-xl font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase whitespace-nowrap ${
            isLight ? "text-[#FFFFFF]" : "text-[#171717]"
          }`}
        >
          YPR GROUPS
        </span>
        <span
          className={`text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.2em] uppercase mt-1 whitespace-nowrap ${
            isLight ? "text-[#F5F2EC]/80" : "text-[#68645E]"
          }`}
        >
          <span className="sm:hidden">Construction &amp; Heritage</span>
          <span className="hidden sm:inline">Build &bull; Heritage &bull; Infrastructure</span>
        </span>
      </span>
    </Link>
  );
}
