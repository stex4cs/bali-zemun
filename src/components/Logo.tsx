import { ArchMark } from "./Icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <ArchMark className="h-7 w-auto shrink-0 md:h-8" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.7rem] tracking-[0.32em] md:text-[1.9rem]">BALI</span>
        <span className="mt-1 text-[0.52rem] tracking-[0.42em] uppercase opacity-80">
          Colosseum Hotel
        </span>
      </span>
    </span>
  );
}
