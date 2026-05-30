import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
import { useCharacters } from "./useCharacters";
import { useAppStore } from "@lib/hooks/useAppStore";
import { mockCharacters } from "../../../test/mocks";

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

beforeEach(() => {
  useAppStore.setState({ preferredHouse: null, favoriteIds: [] });
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(JSON.stringify(mockCharacters))
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("useCharacters", () => {
  it("returns only characters that have an image", async () => {
    const { result } = renderHook(() => useCharacters("all"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.characters.every((c) => c.image)).toBe(true);
    expect(result.current.characters.find((c) => c.id === "4")).toBeUndefined();
  });

  it("returns all characters with images for 'all' filter", async () => {
    const { result } = renderHook(() => useCharacters("all"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    // mockCharacters has 4 entries; Dobby (id "4") has no image
    expect(result.current.characters).toHaveLength(3);
  });

  it("returns only students for 'students' filter", async () => {
    const { result } = renderHook(() => useCharacters("students"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.characters.length).toBeGreaterThan(0);
    expect(result.current.characters.every((c) => c.hogwartsStudent)).toBe(true);
  });

  it("returns only staff for 'staff' filter", async () => {
    const { result } = renderHook(() => useCharacters("staff"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.characters.length).toBeGreaterThan(0);
    expect(result.current.characters.every((c) => c.hogwartsStaff)).toBe(true);
  });

  it("returns only favorited characters for 'favorite' filter", async () => {
    useAppStore.setState({ preferredHouse: null, favoriteIds: ["1"] });

    const { result } = renderHook(() => useCharacters("favorite"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.characters).toHaveLength(1);
    expect(result.current.characters[0].id).toBe("1");
  });

  it("returns empty list when no favorites are set for 'favorite' filter", async () => {
    const { result } = renderHook(() => useCharacters("favorite"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.characters).toHaveLength(0);
  });

  it("is loading initially", () => {
    const { result } = renderHook(() => useCharacters("all"), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
  });
});
