import { memo } from "react";

function SegmentedControl({ options, value, onChange }) {
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  return (
    <div className="relative inline-grid w-full rounded-2xl border border-white/10 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:w-auto">
      <div
        aria-hidden="true"
        className="absolute bottom-1 top-1 rounded-xl bg-gradient-to-b from-white to-slate-200 shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition-all duration-300 ease-out"
        style={{
          left: `calc(${(100 / options.length) * selectedIndex}% + 0.25rem)`,
          width: `calc(${100 / options.length}% - 0.5rem)`,
        }}
      />

      <div
        className="relative grid"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((option) => {
          const isActive = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`relative z-10 rounded-xl px-3 py-2 text-sm font-medium transition duration-300 ${
                isActive ? "text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default memo(SegmentedControl);
