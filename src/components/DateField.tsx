"use client";

/** YYYY-MM-DD → DD/MM/YYYY (the hotel's preferred day/month/year format). */
export const dmy = (value: string) => (value ? value.split("-").reverse().join("/") : "");

/**
 * Date field that always reads day/month/year. Native date inputs follow the device's
 * region format (e.g. "Dec 4, 2026" on an English iPhone), so the native input — and its
 * picker — sits invisibly on top and only the formatted text underneath is shown.
 */
export function DateField({
  id,
  name,
  value,
  min,
  onChange,
  compact = false,
}: {
  id: string;
  name?: string;
  value: string;
  min?: string;
  onChange: (v: string) => void;
  compact?: boolean;
}) {
  return (
    <div className="relative has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-bronze">
      <span className={`field pointer-events-none block ${compact ? "border-0! py-1!" : ""}`} aria-hidden>
        {dmy(value) || <span className="text-muted">dd/mm/yyyy</span>}
      </span>
      <input
        id={id}
        name={name}
        type="date"
        className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => {
          try {
            e.currentTarget.showPicker();
          } catch {}
        }}
      />
    </div>
  );
}
