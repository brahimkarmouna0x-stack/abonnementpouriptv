export interface Trending {
  title: string;
  quality: string;
  genre: string;
  rating: string | number;
  image: string;
  type: "movies" | "series" | "lives" | "sports";
  popularity?: number;
  date?: Date | number;
  id?: number | string;
  overview?: string;
  backdrop?: string;
}

/**
 * Static fallback catalogue for the /popular page (used only if the live TMDB
 * fetch fails) and the home "Films & séries" section.
 *
 * NOTE: These entries are deliberately GENERIC content categories — no
 * specific copyrighted film/series titles, no self-hosted poster artwork, and
 * no third-party broadcaster/channel logos. The previous version referenced
 * copyrighted posters (Blade Runner 2049, Peaky Blinders, Better Call Saul,
 * Arcane, …) and broadcaster logos (beIN Sports, BBC, HBO Max, Disney+, …) that
 * were removed for copyright/trademark compliance. Do not reintroduce specific
 * titles or brand logos here without documented licensing.
 */
export const trendingNow: Trending[] = [
  { title: "Action & aventure", quality: "4K", genre: "Films", rating: "4K", type: "movies", image: "" },
  { title: "Drames primés", quality: "4K", genre: "Films", rating: "4K", type: "movies", image: "" },
  { title: "Comédies", quality: "HD", genre: "Films", rating: "HD", type: "movies", image: "" },
  { title: "Science-fiction & fantastique", quality: "4K", genre: "Séries", rating: "4K", type: "series", image: "" },
  { title: "Séries policières", quality: "4K", genre: "Séries", rating: "4K", type: "series", image: "" },
  { title: "Séries à binge-watcher", quality: "HD", genre: "Séries", rating: "HD", type: "series", image: "" },
  { title: "Sport en direct", quality: "LIVE", genre: "Sport", rating: "Live", type: "lives", image: "" },
  { title: "Actualités en continu", quality: "HD", genre: "Actualités", rating: "Live", type: "lives", image: "" },
  { title: "Chaînes jeunesse", quality: "HD", genre: "Famille", rating: "Live", type: "lives", image: "" },
  { title: "Chaînes musicales", quality: "HD", genre: "Musique", rating: "Live", type: "lives", image: "" },
  { title: "Documentaires", quality: "4K", genre: "Découverte", rating: "Live", type: "lives", image: "" },
  { title: "Chaînes internationales", quality: "HD", genre: "International", rating: "Live", type: "lives", image: "" },
];
