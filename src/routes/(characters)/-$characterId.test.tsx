import { render, screen } from "@testing-library/react";
import { useAppStore } from "@lib/hooks/useAppStore";
import { mockCharacter } from "../../test/mocks";
import { CharacterDetailView } from "./-components/CharacterDetailView";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: React.ReactNode; to?: string; [key: string]: unknown }) => (
    <a href={to} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>
  ),
}));

describe("CharacterDetailView", () => {
  beforeEach(() => {
    useAppStore.setState({ favoriteIds: [] });
  });

  it("renders the character name", () => {
    render(<CharacterDetailView character={mockCharacter} />);
    expect(screen.getByText("Harry Potter")).toBeInTheDocument();
  });

  it("renders basic information fields", () => {
    render(<CharacterDetailView character={mockCharacter} />);
    expect(screen.getByText("human")).toBeInTheDocument();
    expect(screen.getByText("male")).toBeInTheDocument();
    expect(screen.getByText("half-blood")).toBeInTheDocument();
  });

  it("renders alternate names when present", () => {
    render(<CharacterDetailView character={mockCharacter} />);
    expect(screen.getByText("The Boy Who Lived, The Chosen One")).toBeInTheDocument();
  });

  it("renders formatted date of birth", () => {
    render(<CharacterDetailView character={mockCharacter} />);
    expect(screen.getByText(/1980/)).toBeInTheDocument();
  });

  it("renders actor name", () => {
    render(<CharacterDetailView character={mockCharacter} />);
    expect(screen.getByText("Daniel Radcliffe")).toBeInTheDocument();
  });

  it("renders without errors when optional fields are absent", () => {
    render(<CharacterDetailView character={{ ...mockCharacter, dateOfBirth: undefined, patronus: undefined, alternate_names: [] }} />);
    expect(screen.getByText("Harry Potter")).toBeInTheDocument();
  });
});
