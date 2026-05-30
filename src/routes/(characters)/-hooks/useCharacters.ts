import { useQuery } from "@tanstack/react-query";
import { fetchCharacters } from "@lib/api/characters";
import { useAppStore } from "@lib/hooks/useAppStore";
import { Character } from "@lib/constants/characters";
import { CharacterFilterType } from "@lib/constants/filters";

type ActiveFilter = CharacterFilterType | "all";

export const useCharacters = (filter: ActiveFilter = "all") => {
  const { preferredHouse, favoriteIds } = useAppStore();
  const { data, ...rest } = useQuery<Character[]>({
    queryKey: ["characters", preferredHouse],
    queryFn: () => fetchCharacters(preferredHouse),
    staleTime: Infinity,
  });

  const withImages = data?.filter((character) => character.image) || [];

  const characters = withImages.filter((character) => {
    if (filter === "students") return character.hogwartsStudent;
    if (filter === "staff") return character.hogwartsStaff;
    if (filter === "favorite") return favoriteIds.includes(character.id);
    return true;
  });

  return {
    characters,
    ...rest,
  };
};
