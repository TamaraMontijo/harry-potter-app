import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HousePreferenceGateway } from "./HousePreferenceGateway";
import { useAppStore } from "@lib/hooks/useAppStore";

describe("HousePreferenceGateway", () => {
  beforeEach(() => {
    useAppStore.setState({ preferredHouse: undefined });
  });

  it("renders children when preferredHouse is a specific house", () => {
    useAppStore.setState({ preferredHouse: "Gryffindor" });
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    expect(screen.getByText("App Content")).toBeInTheDocument();
  });

  it("renders children when preferredHouse is null (show all characters)", () => {
    useAppStore.setState({ preferredHouse: null });
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    expect(screen.getByText("App Content")).toBeInTheDocument();
  });

  it("shows house selection UI when preferredHouse is undefined", () => {
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    expect(screen.getByText("Choose your preferred house")).toBeInTheDocument();
    expect(screen.queryByText("App Content")).not.toBeInTheDocument();
  });

  it("sets preferredHouse to null when 'Show all characters' is clicked", async () => {
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    await userEvent.click(screen.getByRole("button", { name: "Show all characters" }));
    expect(useAppStore.getState().preferredHouse).toBeNull();
  });

  it("sets preferredHouse to 'Gryffindor' when Gryffindor card is clicked", async () => {
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    await userEvent.click(screen.getByRole("button", { name: "Gryffindor" }));
    expect(useAppStore.getState().preferredHouse).toBe("Gryffindor");
  });

  it("sets preferredHouse to 'Slytherin' when Slytherin card is clicked", async () => {
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    await userEvent.click(screen.getByRole("button", { name: "Slytherin" }));
    expect(useAppStore.getState().preferredHouse).toBe("Slytherin");
  });

  it("sets preferredHouse to 'Hufflepuff' when Hufflepuff card is clicked", async () => {
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    await userEvent.click(screen.getByRole("button", { name: "Hufflepuff" }));
    expect(useAppStore.getState().preferredHouse).toBe("Hufflepuff");
  });

  it("sets preferredHouse to 'Ravenclaw' when Ravenclaw card is clicked", async () => {
    render(<HousePreferenceGateway><div>App Content</div></HousePreferenceGateway>);
    await userEvent.click(screen.getByRole("button", { name: "Ravenclaw" }));
    expect(useAppStore.getState().preferredHouse).toBe("Ravenclaw");
  });
});
