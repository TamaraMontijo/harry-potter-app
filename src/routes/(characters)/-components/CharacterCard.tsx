import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { cn } from "@lib/utils";
import { Character } from "@lib/constants/characters";
import { useAppStore } from "@lib/hooks/useAppStore";

type CharacterCardProps = {
  character: Character;
  className?: string;
  asLink?: boolean;
};

export const CharacterCard = ({ character, className, asLink = true }: CharacterCardProps) => {
  const favoriteIds = useAppStore((store) => store.favoriteIds);
  const toggleFavorite = useAppStore((store) => store.toggleFavorite);
  const isFavorite = favoriteIds.includes(character.id);

  const favoriteButton = (
    <button
      onClick={() => toggleFavorite(character.id)}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      className={cn(
        "absolute right-2.5 top-2.5 z-10 transition-colors",
        isFavorite ? "text-amber-400" : "text-white/50 hover:text-white/80"
      )}
    >
      <Star size={18} fill={isFavorite ? "currentColor" : "none"} />
    </button>
  );

  const image = (
    <>
      <img
        src={character.image}
        alt={character.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-stone-900/20" />
    </>
  );

  if (!asLink) {
    return (
      <article
        className={cn(
          "relative isolate flex h-87.5 flex-col justify-end overflow-hidden rounded-2xl px-3 py-6 shadow-md shadow-zinc-950",
          className
        )}
      >
        {image}
        {favoriteButton}
        <h3 className="z-10 font-light tracking-wide">{character.name}</h3>
      </article>
    );
  }

  return (
    <div
      className={cn(
        "relative isolate flex h-87.5 overflow-hidden rounded-2xl shadow-md shadow-zinc-950",
        className
      )}
    >
      {image}
      <Link
        to="/$characterId"
        params={{ characterId: character.id }}
        className="absolute inset-0 z-0 flex flex-col justify-end px-3 py-6"
      >
        <h3 className="font-light tracking-wide">{character.name}</h3>
      </Link>
      {favoriteButton}
    </div>
  );
};
