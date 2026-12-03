/**
 * Media & content types.
 *
 * RULE: no component may contain a literal media path. Every video, poster and
 * still is declared here and referenced by id, so swapping placeholder files
 * for final masters is a one-file change and never a hunt through JSX.
 */

export type AspectRatio = "16/9" | "3/2" | "3/4" | "1/1" | "9/16";

export interface VideoSource {
  /** Path under /public, or an absolute CDN URL. */
  src: string;
  type: "video/mp4" | "video/webm";
}

export interface VideoAsset {
  kind: "video";
  /** Stable id — also the cache key for the playback registry. */
  id: string;
  /** Ordered by preference; the browser picks the first it can play. */
  sources: VideoSource[];
  /**
   * Lighter / reframed encode for small screens. When absent, `sources` is
   * used at every width.
   */
  mobileSources?: VideoSource[];
  /**
   * REQUIRED. The poster is the layout's load-bearing frame: it holds the box
   * before playback, covers the first-frame flash, and is the entire visual
   * under reduced-motion and save-data. Never ship a video without one.
   */
  poster: string;
  aspect: AspectRatio;
  /** Seconds. Lets progress UI render correctly before metadata arrives. */
  duration?: number;
  alt: string;
  /**
   * True while this points at a stand-in file. Renders a visible dev-only
   * badge so placeholder media can never silently reach production.
   */
  placeholder?: boolean;
}

export interface ImageAsset {
  kind: "image";
  id: string;
  src: string;
  alt: string;
  aspect: AspectRatio;
  width: number;
  height: number;
  placeholder?: boolean;
}

export type MediaAsset = VideoAsset | ImageAsset;

export interface Credit {
  role: string;
  name: string;
}

/**
 * Anything the fullscreen player can open.
 *
 * The player used to take a whole `Project`, which quietly capped a story at
 * one film — `project.film` was the only asset it could ever reach. Stories now
 * carry several, so the player takes only what it actually needs to play.
 */
export interface PlayableFilm {
  /** Stable key. Changing it remounts the player on a new film. */
  id: string;
  /** Label shown in the player chrome. */
  title: string;
  asset: VideoAsset;
}

/**
 * A film inside a story other than the hero — the ones stacked below it.
 *
 * Each carries its own loop, because the block on the page plays ambiently the
 * same way the hero does, and its own poster comes with that loop.
 */
export interface StoryFilm {
  /** Unique within the story; also the deep-link hash on the project page. */
  id: string;
  title: string;
  /** Optional one-liner under the title. */
  summary?: string;
  film: VideoAsset;
  loop: VideoAsset;
}

/**
 * How a story landed once it was out: a screenshot of the post that carried
 * it, and the one number worth saying about that post.
 *
 * A screenshot rather than an embed. An embedded post loads a third-party
 * script, tracks the visitor and can be deleted out from under the page; a
 * picture of it is none of those things and still reads as proof.
 */
export interface StoryReception {
  /** Where it ran. Set small above the figure. */
  label: string;
  /** The headline number, e.g. "2M+ views". */
  figure: string;
  /** One or two sentences under the figure. */
  body: string;
  image: ImageAsset;
}

export interface Project {
  slug: string;
  /** Brand or client. Rendered in the medium weight. */
  client: string;
  /** Campaign or film name. Rendered in the light weight. */
  title: string;
  /** Order on /stories and in the home reel. 1-based. */
  index: number;
  /** Appears in the home reel when true. */
  featured: boolean;
  /** Sentence or two, shown on the project page hero. */
  summary: string;
  /** The hero film — opens in the fullscreen player. */
  film: VideoAsset;
  /** Muted loop used for the card and reel backgrounds. */
  loop: VideoAsset;
  /**
   * A designed thumbnail for the /stories card and link previews, in place of
   * the loop's own first frame. Absent for most stories.
   *
   * Deliberately NOT used by the story hero or the home reel: both set the
   * title over the frame, and under reduced motion the poster is all that ever
   * shows, so a thumbnail with its own lettering would sit under the title for
   * good.
   */
  thumbnail?: string;
  /**
   * Further films in the same story, in the order they appear below the hero.
   * Empty for single-film stories, which is most of them.
   */
  moreFilms: StoryFilm[];
  /** Behind-the-scenes stills for the drag gallery. */
  gallery: ImageAsset[];
  /** How the piece did once posted. Absent for most stories. */
  reception?: StoryReception;
  credits: Credit[];
  year: number;
}

/**
 * One body of work inside a stills project.
 *
 * Most clients here are not one shoot. Shoreline Motoring is three cars,
 * Blaque Diamond is four fitments, Blazar is four lens lines — one page each,
 * one sheet per body of work, because a single sheet mixing an AMG GT with an
 * F-150 reads as a folder rather than as a portfolio.
 *
 * The viewer treats a gallery as the unit: arrows walk the frames of the sheet
 * you opened and stop at its ends, rather than running on into the next car.
 */
export interface StillsGallery {
  /** Unique within the project; also the deep-link hash on the page. */
  id: string;
  /**
   * Shown above the sheet. Omitted when the project has only one gallery,
   * where it would just repeat the title at the top of the page.
   */
  title?: string;
  images: ImageAsset[];
}

/**
 * A photography set on /stills.
 *
 * Deliberately NOT a `Project`. A story is a film with supporting stills; a
 * stills set is the photography itself, and it has no loop, no film, no
 * duration and no reel position. Folding the two together would have put four
 * always-empty video fields on every photo set and a `gallery` that means
 * something different on each side of the union.
 *
 * The two can still describe the same shoot — /stories/shoreline-f150-raptor
 * and the Shoreline stills set are the film and the photography from one job,
 * and they share the encoded frames rather than each holding a copy.
 */
export interface StillsProject {
  slug: string;
  /** Brand or client. The primary line under a tile. */
  client: string;
  /** The set's name. Rendered in the light weight beneath the client. */
  title: string;
  /** One or two sentences, shown under the banner on the set's own page. */
  description: string;
  year: number;
  /** The tile image and the page banner. The first frame of the first gallery. */
  hero: ImageAsset;
  /** One or more sheets, in page order. */
  galleries: StillsGallery[];
}

export interface Creator {
  slug: string;
  name: string;
  role: string;
  /** Full-bleed media revealed behind the index on hover. */
  backdrop: MediaAsset;
  /** Small circular portrait beside the name. */
  portrait: ImageAsset;
  bio: string;
}

/** One line of the /about services list. */
export interface Service {
  title: string;
  body: string;
}
