import { cn } from "@/lib/utils";

interface OceanTradeLogoProps {
  variant?: "light" | "dark";
  compactMobile?: boolean;
  className?: string;
}

export function OceanTradeLogo({
  variant = "light",
  compactMobile = false,
  className,
}: OceanTradeLogoProps) {
  const isLight = variant === "light";
  return (
    <span className={cn("flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0", className)}>
      <svg
        className={cn(
          compactMobile ? "w-10 h-6 sm:w-12 sm:h-8" : "w-11 h-7 sm:w-12 sm:h-8",
          "shrink-0"
        )}
        viewBox="0 0 64 38"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="transition-colors duration-200"
          d="M3 21.5C6.8 15.6 10.6 13.4 14 12.5C16.5 7.5 21.5 5.5 25.5 6.2C23.5 8.5 22.8 10.6 23 12.2C28.5 13.5 32.5 16.5 35.5 17.6C30.5 17.8 26 15.6 20.5 15.4C15.2 15.2 11.2 17.6 9.2 21.2C11.2 24.4 14 26.2 16.8 26.8C18.2 23.8 21.2 21.8 25 22.2C23.4 23.8 22.6 25.6 22.8 27.2C27.5 26.4 31.8 22.4 36.2 16.8C41.2 10.4 47.5 8.2 55.5 10.2C48.2 10.8 43.2 14.5 38.6 20.6C33.4 27.5 26.8 31.2 18.5 31.2C11.2 31.2 5.8 27.4 3 21.5Z"
          fill={isLight ? "#FFFFFF" : "#092C45"}
        />
        <path
          d="M25 32.2C33.5 31.6 39.2 26.2 44.5 20.4C48.8 15.6 53.5 13.6 59.5 14.4C54.2 15.2 50.2 18.2 46.2 22.8C40.8 29 34.2 33.2 25 32.2Z"
          fill="#38A6B5"
        />
      </svg>
      <span className="flex flex-col min-w-0">
        <span
          className={cn(
            "font-display text-brand-title tracking-widest uppercase leading-none whitespace-nowrap",
            compactMobile && "text-[16px] sm:text-[18px]"
          )}
        >
          OCEANTRADE
        </span>
        <span
          className={cn(
            "hidden sm:block font-brand brand-sub-vi uppercase mt-0.5 truncate",
            isLight ? "opacity-90" : "text-text-muted"
          )}
        >
          THƯƠNG MẠI THỦY HẢI SẢN &amp; THỰC PHẨM ĐÔNG LẠNH
        </span>
        <span
          className={cn(
            "hidden sm:block font-brand brand-sub-en uppercase truncate",
            isLight ? "opacity-75" : "text-text-muted opacity-90"
          )}
        >
          SEAFOOD &amp; FROZEN FOOD TRADING
        </span>
      </span>
    </span>
  );
}
