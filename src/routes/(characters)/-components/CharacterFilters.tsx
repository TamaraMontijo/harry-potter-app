import { Button } from "@lib/components/Button";
import { characterFilters, CharacterFilterType } from "@lib/constants/filters";

type ActiveFilter = CharacterFilterType | "all";

type CharacterFiltersProps = {
  activeFilter: ActiveFilter;
  onFilterChange: (filter: ActiveFilter) => void;
};

const filterLabels: Record<ActiveFilter, string> = {
  all: "All Characters",
  students: "Students",
  staff: "Staff",
  favorite: "Favorite",
};

const allFilters: ActiveFilter[] = ["all", ...characterFilters];

export const CharacterFilters = ({ activeFilter, onFilterChange }: CharacterFiltersProps) => {
  return (
    <div className="flex justify-center py-4">
      <div className="flex gap-1 rounded-xl bg-amber-900/15 px-2 py-1">
        {allFilters.map((filter) => (
          <Button key={filter} active={activeFilter === filter} onClick={() => onFilterChange(filter)} className="font-mono text-sm">
            {filterLabels[filter]}
          </Button>
        ))}
      </div>
    </div>
  );
};
