import { createFileRoute, notFound } from "@tanstack/react-router";
import { fetchCharacter } from "@lib/api/characters";
import { CharacterDetailView } from "./-components/CharacterDetailView";

export const Route = createFileRoute("/(characters)/$characterId")({
  loader: async ({ context: { queryClient }, params: { characterId } }) => {
    const character = await queryClient.ensureQueryData({
      queryKey: ["character", characterId],
      queryFn: () => fetchCharacter(characterId),
    });
    if (!character) throw notFound();
    return character;
  },
  notFoundComponent: () => (
    <div className="flex flex-col items-center gap-2 py-20 text-center">
      <p className="text-lg text-amber-200/60">Character not found.</p>
      <p className="text-sm text-amber-200/30">Try a different character ID.</p>
    </div>
  ),
  component: function CharacterDetailRoute() {
    const character = Route.useLoaderData();
    return <CharacterDetailView character={character} />;
  },
});
