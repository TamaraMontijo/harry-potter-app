import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharactersGrid } from "./CharactersGrid";
import { useCharacters } from "../-hooks/useCharacters";
import { useAppStore } from "@lib/hooks/useAppStore";
import { mockCharacters } from "../../../test/mocks";

vi.mock("../-hooks/useCharacters");
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) => (
    <a {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>
  ),
}));

const mockUseCharacters = vi.mocked(useCharacters);

describe("CharactersGrid", () => {
  beforeEach(() => {
    useAppStore.setState({ favoriteIds: [] });
  });

  it("shows a spinner when loading", () => {
    mockUseCharacters.mockReturnValue({ characters: [], isLoading: true, isError: false, error: null } as ReturnType<typeof useCharacters>);
    render(<CharactersGrid />);
    expect(screen.getByText("⍥")).toBeInTheDocument();
  });

  it("shows an error message when there is an error", () => {
    mockUseCharacters.mockReturnValue({ characters: [], isLoading: false, isError: true, error: null } as ReturnType<typeof useCharacters>);
    render(<CharactersGrid />);
    expect(screen.getByText("Something went wrong while fetching characters.")).toBeInTheDocument();
  });

  it("shows 'No characters found' when the list is empty", () => {
    mockUseCharacters.mockReturnValue({ characters: [], isLoading: false, isError: false, error: null } as ReturnType<typeof useCharacters>);
    render(<CharactersGrid />);
    expect(screen.getByText("No characters found.")).toBeInTheDocument();
  });

  it("renders a card for each character", () => {
    const characters = mockCharacters.filter((c) => c.image);
    mockUseCharacters.mockReturnValue({ characters, isLoading: false, isError: false, error: null } as ReturnType<typeof useCharacters>);
    render(<CharactersGrid />);

    characters.forEach((character) => {
      expect(screen.getByText(character.name!)).toBeInTheDocument();
    });
  });

  it("renders the filter bar", () => {
    mockUseCharacters.mockReturnValue({ characters: [], isLoading: false, isError: false, error: null } as ReturnType<typeof useCharacters>);
    render(<CharactersGrid />);
    expect(screen.getByRole("button", { name: "All Characters" })).toBeInTheDocument();
  });

  it("passes the selected filter to useCharacters when a filter button is clicked", async () => {
    mockUseCharacters.mockReturnValue({ characters: [], isLoading: false, isError: false, error: null } as ReturnType<typeof useCharacters>);
    render(<CharactersGrid />);
    await userEvent.click(screen.getByRole("button", { name: "Students" }));
    expect(mockUseCharacters).toHaveBeenCalledWith("students");
  });
});
