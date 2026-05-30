import { useQuery } from "@tanstack/react-query";
import { fetchCharacters } from "@lib/api/characters";
import { useAppStore } from "@lib/hooks/useAppStore";
import { Character } from "@lib/constants/characters";
import { ActiveFilter } from "@lib/constants/filters";

export const useCharacters = (filter: ActiveFilter = "all") => {
  const { preferredHouse, favoriteIds } = useAppStore();
  const { data, isLoading, isError, error } = useQuery<Character[]>({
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

  return { characters, isLoading, isError, error };
};
