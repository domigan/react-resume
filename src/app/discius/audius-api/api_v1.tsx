export const PROVIDER = "https://api.audius.co/v1";
const APP_NAME = "domigans-discovery";

export type Track = {
  id: string;
  title: string;
  user: { name: string };
  artwork: { "150x150"?: string; "480x480"?: string; mirrors?: string[] } | null;
  duration: number;
  genre: string | null;
  permalink: string;
  is_streamable?: boolean;
  is_stream_gated?: boolean;
};

function isTrack(value: unknown): value is Track {
  if (!value || typeof value !== "object") return false;
  const track = value as Record<string, unknown>;
  const user = track.user;
  return typeof track.id === "string" && typeof track.title === "string" &&
    typeof track.duration === "number" && typeof track.permalink === "string" &&
    !!user && typeof user === "object" && typeof (user as Record<string, unknown>).name === "string";
}

export async function fetchTracks(
  options: { query?: string; genre?: string },
  signal: AbortSignal
): Promise<Track[]> {
  const params = new URLSearchParams({ app_name: APP_NAME, limit: "30" });
  const searching = Boolean(options.query);
  if (options.query) params.set("query", options.query);
  if (!searching && options.genre && options.genre !== "Trending") {
    params.set("genre", options.genre);
  }
  const response = await fetch(`${PROVIDER}/tracks/${searching ? "search" : "trending"}?${params}`, { signal });
  if (!response.ok) throw new Error(`Audius returned ${response.status}`);
  const result: unknown = await response.json();
  if (!result || typeof result !== "object" || !("data" in result) || !Array.isArray(result.data)) {
    throw new Error("Audius returned an unexpected response");
  }
  return result.data.filter(isTrack).filter((track) => track.is_streamable !== false && track.is_stream_gated !== true);
}

export function streamUrl(id: string): string {
  return `${PROVIDER}/tracks/${encodeURIComponent(id)}/stream?${new URLSearchParams({ app_name: APP_NAME })}`;
}
