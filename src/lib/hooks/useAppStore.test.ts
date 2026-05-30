import { useAppStore } from "./useAppStore";

describe("useAppStore", () => {
  beforeEach(() => {
    useAppStore.setState({
      preferredHouse: undefined,
      favoriteIds: [],
    });
  });

  describe("setPreferredHouse", () => {
    it("sets a specific house", () => {
      useAppStore.getState().setPreferredHouse("Gryffindor");
      expect(useAppStore.getState().preferredHouse).toBe("Gryffindor");
    });

    it("sets null to show all characters", () => {
      useAppStore.getState().setPreferredHouse(null);
      expect(useAppStore.getState().preferredHouse).toBeNull();
    });

    it("sets undefined to trigger house selection", () => {
      useAppStore.getState().setPreferredHouse("Slytherin");
      useAppStore.getState().setPreferredHouse(undefined);
      expect(useAppStore.getState().preferredHouse).toBeUndefined();
    });
  });

  describe("toggleFavorite", () => {
    it("starts with empty favoriteIds", () => {
      expect(useAppStore.getState().favoriteIds).toEqual([]);
    });

    it("adds an id when not already in favorites", () => {
      useAppStore.getState().toggleFavorite("1");
      expect(useAppStore.getState().favoriteIds).toContain("1");
    });

    it("removes an id when already in favorites", () => {
      useAppStore.getState().toggleFavorite("1");
      useAppStore.getState().toggleFavorite("1");
      expect(useAppStore.getState().favoriteIds).not.toContain("1");
    });

    it("does not affect other ids when toggling one off", () => {
      useAppStore.getState().toggleFavorite("1");
      useAppStore.getState().toggleFavorite("2");
      useAppStore.getState().toggleFavorite("1");
      expect(useAppStore.getState().favoriteIds).toEqual(["2"]);
    });
  });
});
