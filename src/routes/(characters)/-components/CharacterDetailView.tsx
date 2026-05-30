import { Castle, Clapperboard, User, Wand2 } from "lucide-react";
import { Character } from "@lib/constants/characters";
import { InfoSection } from "@lib/components/InfoSection";
import { formatDate } from "@lib/utils";
import { CharacterCard } from "./CharacterCard";

type CharacterDetailViewProps = {
  character: Character;
};

export function CharacterDetailView({ character }: CharacterDetailViewProps) {
  return (
    <div className="flex flex-col items-center gap-6 px-4 md:mx-auto md:flex-row md:items-start md:gap-[18px] md:px-8">
      <div className="flex w-[220px] flex-col gap-3 md:shrink-0">
        <CharacterCard character={character} asLink={false} className="w-[220px]" />
        {character.alternate_names && character.alternate_names.length > 0 && (
          <p className="text-sm italic text-amber-50/50">
            {character.alternate_names.join(", ")}
          </p>
        )}
      </div>

      <div className="w-full rounded-[20px] bg-zinc-950 p-6 md:w-[544px]">
        <InfoSection title="Basic Information" icon={<User size={18} />}>
          <InfoSection.Grid>
            <InfoSection.Item label="Species" value={character.species || "—"} />
            <InfoSection.Item label="Gender" value={character.gender || "—"} />
            <InfoSection.Item
              label="Date of Birth"
              value={formatDate(character.dateOfBirth) || "—"}
            />
            <InfoSection.Item label="Ancestry" value={character.ancestry || "—"} />
            <InfoSection.Item label="Eye Color" value={character.eyeColour || "—"} />
            <InfoSection.Item label="Hair Color" value={character.hairColour || "—"} />
          </InfoSection.Grid>
        </InfoSection>

        <InfoSection.Divider />

        <InfoSection title="Magical Information" icon={<Wand2 size={18} />}>
          <InfoSection.Grid>
            <InfoSection.Item label="Wizard/Witch" value={character.wizard ? "Yes" : "No"} />
            <InfoSection.Item label="Patronus" value={character.patronus || "—"} />
          </InfoSection.Grid>
        </InfoSection>

        <InfoSection.Divider />

        <InfoSection title="Hogwarts" icon={<Castle size={18} />}>
          <InfoSection.Grid>
            <InfoSection.Item label="Student" value={character.hogwartsStudent ? "Yes" : "No"} />
            <InfoSection.Item label="Staff" value={character.hogwartsStaff ? "Yes" : "No"} />
          </InfoSection.Grid>
        </InfoSection>

        <InfoSection.Divider />

        <InfoSection title="Portrayed By" icon={<Clapperboard size={18} />}>
          <p className="font-light tracking-wide">{character.actor || "—"}</p>
        </InfoSection>
      </div>
    </div>
  );
}
