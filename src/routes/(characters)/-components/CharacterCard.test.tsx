import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterCard } from "./CharacterCard";
import { useAppStore } from "@lib/hooks/useAppStore";
import { mockCharacter } from "../../../test/mocks";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: React.ReactNode; to?: string; [key: string]: unknown }) => (
    <a href={to} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>
  ),
}));

describe("CharacterCard", () => {
  beforeEach(() => {
    useAppStore.setState({ favoriteIds: [] });
  });

  it("renders the character name", () => {
    render(<CharacterCard character={mockCharacter} />);
    expect(screen.getByText("Harry Potter")).toBeInTheDocument();
  });

  it("renders the character image with correct src", () => {
    render(<CharacterCard character={mockCharacter} />);
    expect(screen.getByAltText("Harry Potter")).toHaveAttribute("src", mockCharacter.image);
  });

  it("shows 'Add to favorites' button when character is not favorited", () => {
    render(<CharacterCard character={mockCharacter} />);
    expect(screen.getByRole("button", { name: "Add to favorites" })).toBeInTheDocument();
  });

  it("shows 'Remove from favorites' button when character is favorited", () => {
    useAppStore.setState({ favoriteIds: [mockCharacter.id] });
    render(<CharacterCard character={mockCharacter} />);
    expect(screen.getByRole("button", { name: "Remove from favorites" })).toBeInTheDocument();
  });

  it("adds character to favorites when star is clicked", async () => {
    render(<CharacterCard character={mockCharacter} />);
    await userEvent.click(screen.getByRole("button", { name: "Add to favorites" }));
    expect(useAppStore.getState().favoriteIds).toContain(mockCharacter.id);
  });

  it("removes character from favorites when star is clicked again", async () => {
    useAppStore.setState({ favoriteIds: [mockCharacter.id] });
    render(<CharacterCard character={mockCharacter} />);
    await userEvent.click(screen.getByRole("button", { name: "Remove from favorites" }));
    expect(useAppStore.getState().favoriteIds).not.toContain(mockCharacter.id);
  });

  it("renders as a link by default", () => {
    render(<CharacterCard character={mockCharacter} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });

  it("renders without a link when asLink is false", () => {
    render(<CharacterCard character={mockCharacter} asLink={false} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders a link to the character detail route", () => {
    render(<CharacterCard character={mockCharacter} />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/$characterId");
  });
});
