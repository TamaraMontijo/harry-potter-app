import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterFilters } from "./CharacterFilters";

describe("CharacterFilters", () => {
  it("renders all 4 filter buttons", () => {
    render(<CharacterFilters activeFilter="all" onFilterChange={vi.fn()} />);

    expect(screen.getByRole("button", { name: "All Characters" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Students" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Staff" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Favorite" })).toBeInTheDocument();
  });

  it("applies active styling to the active filter button only", () => {
    render(<CharacterFilters activeFilter="students" onFilterChange={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Students" }).className).toContain("bg-yellow-600/60");
    expect(screen.getByRole("button", { name: "All Characters" }).className).not.toContain("bg-yellow-600/60");
    expect(screen.getByRole("button", { name: "Staff" }).className).not.toContain("bg-yellow-600/60");
  });

  it("calls onFilterChange with 'students' when Students is clicked", async () => {
    const onFilterChange = vi.fn();
    render(<CharacterFilters activeFilter="all" onFilterChange={onFilterChange} />);

    await userEvent.click(screen.getByRole("button", { name: "Students" }));
    expect(onFilterChange).toHaveBeenCalledWith("students");
  });

  it("calls onFilterChange with 'staff' when Staff is clicked", async () => {
    const onFilterChange = vi.fn();
    render(<CharacterFilters activeFilter="all" onFilterChange={onFilterChange} />);

    await userEvent.click(screen.getByRole("button", { name: "Staff" }));
    expect(onFilterChange).toHaveBeenCalledWith("staff");
  });

  it("calls onFilterChange with 'favorite' when Favorite is clicked", async () => {
    const onFilterChange = vi.fn();
    render(<CharacterFilters activeFilter="all" onFilterChange={onFilterChange} />);

    await userEvent.click(screen.getByRole("button", { name: "Favorite" }));
    expect(onFilterChange).toHaveBeenCalledWith("favorite");
  });

  it("calls onFilterChange with 'all' when All Characters is clicked", async () => {
    const onFilterChange = vi.fn();
    render(<CharacterFilters activeFilter="students" onFilterChange={onFilterChange} />);

    await userEvent.click(screen.getByRole("button", { name: "All Characters" }));
    expect(onFilterChange).toHaveBeenCalledWith("all");
  });
});
