import { useState } from "react";
import Icon from "../ui/Icon";
import { cn } from "../../lib/cn";

/**
 * @param {{ options: string[], onFilterClick?: () => void }} props
 */
export default function FilterChips({ options, onFilterClick }) {
  const [active, setActive] = useState(null);

  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
      <button
        onClick={onFilterClick}
        className="flex-shrink-0 flex items-center gap-2 bg-primary/10 text-primary border border-primary/30 rounded-full px-4 py-2 font-label-sm text-label-sm whitespace-nowrap hover:bg-primary/20 transition-colors"
      >
        <Icon name="tune" filled size={16} />
        Filters
      </button>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => setActive(active === option ? null : option)}
          className={cn(
            "flex-shrink-0 rounded-full px-4 py-2 font-label-sm text-label-sm whitespace-nowrap border transition-colors",
            active === option
              ? "bg-primary/10 text-primary border-primary/30"
              : "bg-surface-container-high text-on-surface border-outline-variant hover:border-primary"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
