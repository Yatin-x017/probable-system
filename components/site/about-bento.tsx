"use client";

import { useEffect, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from "react";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { ScriptLine } from "@/components/site/brand";

/* -------------------------------------------------------------------------- */
/*  Liquid glassmorphism primitives matching the yats glass system            */
/* -------------------------------------------------------------------------- */

const GLASS_SURFACE_STYLE = {
  background:
    "linear-gradient(145deg, rgba(255, 255, 255, .44) 0%, rgba(255, 255, 255, .16) 52%, rgba(224, 236, 252, .30) 100%)",
  border: "1px solid rgba(255, 255, 255, .78)",
  WebkitBackdropFilter: "blur(36px) saturate(1.9) brightness(1.06)",
  backdropFilter: "blur(36px) saturate(1.9) brightness(1.06)",
  boxShadow:
    "inset 0 1.5px 1px rgba(255, 255, 255, .94), inset 0 -1px 2px rgba(79, 147, 232, .22), inset 0 0 0 1px rgba(255, 255, 255, .32), 0 18px 44px -10px rgba(12, 27, 58, .22), 0 4px 14px rgba(12, 27, 58, .08)",
} as const;

const Card = ({ className, style, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card"
    style={{ ...GLASS_SURFACE_STYLE, ...style }}
    className={cn(
      "glass text-[#0C1B3A] flex flex-col gap-4 overflow-hidden rounded-3xl py-4 text-sm transition-[transform,box-shadow] duration-300",
      className,
    )}
    {...props}
  />
);

const CardContent = ({ className, ...props }: ComponentProps<"div">) => (
  <div data-slot="card-content" className={cn("px-4", className)} {...props} />
);

const Badge = ({ className, ...props }: ComponentProps<"span">) => (
  <span
    data-slot="badge"
    className={cn(
      "inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-white/80 bg-white/55 px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-[#0C1B3A] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]",
      className,
    )}
    {...props}
  />
);

export interface CarouselImage {
  src: string;
  alt: string;
}

export interface MusicPlayerData {
  coverSrc: string;
  coverAlt: string;
  eyeSrc: string;
  artist: string;
  title: string;
  /** Track length in seconds. */
  durationSeconds: number;
  /** Playback position (in seconds) the timer starts from. */
  initialSeconds: number;
}

export interface TripFolderData {
  title: string;
  badge: string;
  /** Three photos that slide out of the folder. */
  photos: [string, string, string];
  photoAlt: string;
  folderFrontSrc: string;
}

export interface SurpriseNoteData {
  /** Messages shown one after another as the note dodges the pointer. */
  notes: string[];
  noteSrc: string;
  message: string;
}

export interface AboutUsPage30Props {
  /** Small script/italic label shown above the heading. */
  eyebrow?: string;
  /** Section heading (keep lowercase to match yats house style). */
  heading?: string;
  /** Images shown in the profile carousel. */
  carouselImages?: CarouselImage[];
  music?: MusicPlayerData;
  trip?: TripFolderData;
  surprise?: SurpriseNoteData;
  className?: string;
}

const DEFAULT_CAROUSEL_IMAGES: CarouselImage[] = [
  {
    src: "https://cdn.21st.dev/assets/mirror/54/54c9e1bc3e690091752ccc69e3ea1fc79013b2545d8a9e75f29fb7dfd9bf1d34.png",
    alt: "Behind the scenes snapshot 1",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/a6/a682d9364d0d54435f1b50d454c5a73f654891ff770a1f22db8b6755136fbc49.png",
    alt: "Behind the scenes snapshot 2",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/6f/6f1be58e568f8a68a79afbd9173b8c91d1231929b5f99a793ae9b24a1605cb07.png",
    alt: "Behind the scenes snapshot 3",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/ec/ece3c2ac106c7d88dbea33330b775078fc7d36a1cdeff1c29c57fe43c2bcc211.png",
    alt: "Behind the scenes snapshot 4",
  },
];

const DEFAULT_MUSIC: MusicPlayerData = {
  coverSrc: "https://cdn.21st.dev/assets/mirror/20/200c3fbf7a85fd3e14118ce21848b91b686e94a7f6ca8b66da9bb467ee9f214e.png",
  coverAlt: "See you again cover art",
  eyeSrc: "https://cdn.21st.dev/assets/mirror/4e/4e7a8c8be96bdd117df12e76b5470e7f7ea9c5b9d72412c9efd17cb3abf91c6e.png",
  artist: "Tyler",
  title: "See you again",
  durationSeconds: 181,
  initialSeconds: 70,
};

const DEFAULT_TRIP: TripFolderData = {
  title: "off the clock",
  badge: "3 snapshots",
  photos: [
    "/media/hobby-chess.jpg",
    "/media/hobby-elden-ring.jpg",
    "https://cdn.21st.dev/assets/mirror/6d/6daee6632166d68e4e3447bce2406704c16c075fae2fafaa5b2e1222f9e17ea7.png",
  ],
  photoAlt: "Snapshot from Yatin's personal collection",
  folderFrontSrc:
    "https://cdn.21st.dev/assets/mirror/2b/2b298838afdfd2a0591db9341448b7afb9423a30f4612c5c4b773c9991cece1b.png",
};

const DEFAULT_SURPRISE: SurpriseNoteData = {
  notes: [
    "Grab it and get surprise",
    "Did you try it again? You silly gullible",
    "Noob :)",
    "Don't try, U can't",
    "Haha, you fall for everything!",
    "Come on, I gave up <",
  ],
  noteSrc:
    "https://cdn.21st.dev/assets/mirror/7a/7a6790180dbb2d4d35cba4e0510a84fe02a8d8ad240fec89c429ce8880d6a9a5.png",
  message: "I have a surprise for you 🙃",
};

const NOTE_POSITIONS = [
  "top-[8%] left-[10%] -rotate-8",
  "top-[5%] left-[54%] rotate-10",
  "top-[4%] left-[4%] -rotate-6",
  "top-[48%] left-[56%] rotate-12",
  "top-[40%] left-[32%] rotate-4",
  "top-[2%] left-[18%] -rotate-10",
];

const FOLDER_PHOTO_MOTION = [
  {
    collapsed: "rotate-2 -translate-y-[48%]",
    hover:
      "group-hover/folder:rotate-3 group-hover/folder:-translate-y-[52%] group-hover/folder:translate-x-1 group-hover/folder:scale-90",
    expanded: "-translate-x-16 -translate-y-[4.5rem] -rotate-[10deg] scale-110",
  },
  {
    collapsed: "-translate-y-[43%]",
    hover: "group-hover/folder:-translate-y-[47%] group-hover/folder:scale-90",
    expanded: "-translate-y-[4.5rem] scale-110",
  },
  {
    collapsed: "-rotate-2 -translate-y-[38%]",
    hover:
      "group-hover/folder:-rotate-3 group-hover/folder:-translate-y-[42%] group-hover/folder:-translate-x-1 group-hover/folder:scale-90",
    expanded: "translate-x-16 -translate-y-16 rotate-[10deg] scale-110",
  },
];

const EQ_BAR_DELAYS = [0, 0.15, 0.3];

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
};

/** Makes a non-native element behave like a toggle button for keyboard users. */
const onToggleKey = (toggle: () => void) => (event: KeyboardEvent<HTMLElement>) => {
  if (event.target !== event.currentTarget) return;

  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggle();
  }
};

/** Smoothly slides and reveals content cleanly without hiding below-the-fold layout. */
const Reveal = ({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.22, delay: Math.min(delay, 0.08) }}
    className={className}
  >
    {children}
  </motion.div>
);

const ProfileCarousel = ({ images }: { images: CarouselImage[] }) => {
  const [index, setIndex] = useState(0);

  const goPrev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setIndex((prev) => (prev + 1) % images.length);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Profile photos"
      style={GLASS_SURFACE_STYLE}
      className="glass relative row-span-2 h-[420px] overflow-hidden rounded-3xl p-2 md:h-[520px]"
    >
      <div className="relative size-full overflow-hidden rounded-[20px]">
        {images.map((image, i) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            aria-hidden={i !== index}
            loading="eager"
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-500",
              i === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}

        {/* Frosted glass indicator pill */}
        <div
          aria-hidden="true"
          className="absolute top-5 right-5 z-10 flex items-center gap-1 rounded-full border border-white/60 bg-[#0C1B3A]/35 px-2.5 py-1.5 backdrop-blur-md"
        >
          {images.map((image, i) => (
            <span
              key={image.src}
              className={cn(
                "block h-1 w-3 rounded-full bg-white transition-opacity duration-300",
                i === index ? "opacity-100" : "opacity-45",
              )}
            />
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          Image {index + 1} of {images.length}
        </p>

        <button
          type="button"
          onClick={goPrev}
          className="group/prev absolute inset-y-0 left-0 flex w-1/4 items-center justify-start pl-3 text-white outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-inset"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-[#0C1B3A]/35 to-transparent opacity-0 backdrop-blur-md transition-opacity duration-300 [mask-image:linear-gradient(to_right,black,transparent)] group-hover/prev:opacity-100 group-focus-visible/prev:opacity-100" />
          <ChevronLeftIcon className="relative size-5 -translate-x-2 opacity-65 drop-shadow transition-all duration-300 group-hover/prev:translate-x-0 group-hover/prev:opacity-100 group-focus-visible/prev:translate-x-0 group-focus-visible/prev:opacity-100" />
          <span className="sr-only">Previous image</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          className="group/next absolute inset-y-0 right-0 flex w-1/4 items-center justify-end pr-3 text-white outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-inset"
        >
          <span className="absolute inset-0 bg-gradient-to-l from-[#0C1B3A]/35 to-transparent opacity-0 backdrop-blur-md transition-opacity duration-300 [mask-image:linear-gradient(to_left,black,transparent)] group-hover/next:opacity-100 group-focus-visible/next:opacity-100" />
          <ChevronRightIcon className="relative size-5 translate-x-2 opacity-65 drop-shadow transition-all duration-300 group-hover/next:translate-x-0 group-hover/next:opacity-100 group-focus-visible/next:translate-x-0 group-focus-visible/next:opacity-100" />
          <span className="sr-only">Next image</span>
        </button>
      </div>
    </div>
  );
};

const MusicPlayerCard = ({ music }: { music: MusicPlayerData }) => {
  const [expanded, setExpanded] = useState(true);
  const [seconds, setSeconds] = useState(music.initialSeconds);

  const { durationSeconds } = music;

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => (prev + 1) % (durationSeconds + 1));
    }, 1000);

    return () => clearInterval(id);
  }, [durationSeconds]);

  const toggle = () => setExpanded((prev) => !prev);

  return (
    <Card
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      aria-label={`${music.title} by ${music.artist}, toggle player details`}
      onClick={toggle}
      onKeyDown={onToggleKey(toggle)}
      className="relative cursor-pointer gap-0 overflow-hidden rounded-3xl p-0 outline-none focus-visible:ring-2 focus-visible:ring-[#1F56BD]"
    >
      <div
        className={cn(
          "relative overflow-hidden transition-all duration-500",
          expanded ? "h-32 rounded-[0_0_50%_50%/0_0_70%_70%]" : "h-[220px] rounded-b-2xl md:h-full",
        )}
      >
        <img
          src={music.coverSrc}
          alt={music.coverAlt}
          loading="eager"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#0C1B3A]/20"
        />
      </div>

      <div
        className={cn(
          "absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500",
          expanded ? "top-32 opacity-100" : "top-1/2 opacity-0",
        )}
      >
        <img
          src={music.eyeSrc}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="size-9 rounded-full object-cover ring-2 ring-white/80 shadow-md"
        />
      </div>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-500",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "space-y-1.5 px-4 pt-5 pb-4 text-center transition-all duration-700",
              expanded ? "opacity-100 blur-none" : "opacity-0 blur-lg",
            )}
          >
            <span aria-hidden="true" className="mx-auto flex h-3 w-fit items-center gap-0.5 text-[#1F56BD]">
              {EQ_BAR_DELAYS.map((delay) => (
                <motion.span
                  key={delay}
                  initial={{ scaleY: 0.3 }}
                  animate={{ scaleY: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.9, ease: "easeInOut", repeat: Infinity, delay }}
                  className="h-full w-0.5 origin-center rounded-full bg-current"
                />
              ))}
            </span>
            <p className="text-xs font-semibold text-[#33425f]">{music.artist}</p>
            <p className="text-sm font-bold text-[#0C1B3A]">{music.title}</p>
            <div className="mx-auto h-px w-6 bg-[#0C1B3A]/20" />
            <p className="flex items-center justify-center gap-1 text-xs font-semibold text-[#33425f] tabular-nums">
              <span className="flex">
                {formatTime(seconds)
                  .split("")
                  .map((char, i) => (
                    <span key={i} className="relative inline-grid overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={char}
                          initial={{ y: "100%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          exit={{ y: "-100%", opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="col-start-1 row-start-1"
                        >
                          {char}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  ))}
              </span>
              <span>/ {formatTime(durationSeconds)}</span>
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

const TripFolderCard = ({ trip }: { trip: TripFolderData }) => {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => setExpanded((prev) => !prev);

  return (
    <Card
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      aria-label={`${trip.title}, ${trip.badge}. Toggle photo folder`}
      onClick={toggle}
      onKeyDown={onToggleKey(toggle)}
      className="cursor-pointer justify-end gap-5 overflow-visible rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#1F56BD]"
    >
      <CardContent>
        <div className="group/folder relative flex aspect-video items-end justify-center">
          {/* Frosted glass folder back pocket */}
          <div className="absolute bottom-0 left-1/2 z-0 h-36 w-40 -translate-x-1/2 rounded-xl border border-white/70 bg-white/35 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]" />

          {trip.photos.map((src, i) => (
            <div
              key={src}
              style={{ zIndex: i + 1 }}
              className={cn(
                "absolute aspect-[290/230] h-auto w-36 overflow-hidden rounded-lg border border-white/80 shadow-md transition-all duration-500",
                expanded
                  ? FOLDER_PHOTO_MOTION[i].expanded
                  : cn(FOLDER_PHOTO_MOTION[i].collapsed, FOLDER_PHOTO_MOTION[i].hover),
              )}
            >
              <img src={src} alt={trip.photoAlt} loading="eager" className="size-full object-cover" />
            </div>
          ))}

          <div
            className={cn(
              "relative z-10 origin-bottom transition-transform duration-500",
              "transform-[perspective(2000px)_rotateX(-25deg)]",
              !expanded && "hover:transform-[perspective(3000px)_rotateX(-35deg)]",
              expanded && "transform-[perspective(4000px)_rotateX(-45deg)]",
            )}
          >
            <img src={trip.folderFrontSrc} alt="" aria-hidden="true" loading="eager" className="w-40 drop-shadow-md" />
          </div>
        </div>
      </CardContent>

      <CardContent>
        <div className="flex items-center justify-center gap-3">
          <p className="text-xl font-bold text-nowrap text-[#0C1B3A] xl:text-2xl">{trip.title}</p>
          <Badge>{trip.badge}</Badge>
        </div>
      </CardContent>
    </Card>
  );
};

const SurpriseNote = ({ surprise }: { surprise: SurpriseNoteData }) => {
  const [step, setStep] = useState(0);
  const text = surprise.notes[step % surprise.notes.length];
  const position = NOTE_POSITIONS[step % NOTE_POSITIONS.length];

  return (
    <div className="relative h-full min-h-[210px]">
      <div className="absolute top-8 right-[14%] left-[14%] h-2 rounded-full border border-white/75 bg-white/55 backdrop-blur-sm" />

      <div
        onMouseEnter={() => setStep((prev) => (prev + 1) % surprise.notes.length)}
        onClick={() => setStep((prev) => (prev + 1) % surprise.notes.length)}
        className={cn("absolute z-10 w-32 cursor-pointer transition-all duration-500", position)}
      >
        <img src={surprise.noteSrc} alt="" aria-hidden="true" loading="eager" className="w-full drop-shadow-md" />
        {/* Light paper stays high-contrast dark ink */}
        <p className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm font-semibold italic text-[#0C1B3A]">
          {text}
        </p>
      </div>

      <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-xl font-bold whitespace-nowrap text-[#0C1B3A] sm:text-2xl">
        {surprise.message}
      </p>
    </div>
  );
};

export function AboutBento({
  eyebrow = "off the clock",
  heading = "the person behind the pixels",
  carouselImages = DEFAULT_CAROUSEL_IMAGES,
  music = DEFAULT_MUSIC,
  trip = DEFAULT_TRIP,
  surprise = DEFAULT_SURPRISE,
  className,
}: AboutUsPage30Props) {
  return (
    <section className={cn("relative py-12 sm:py-16 lg:py-[68px]", className)}>
      <div className="container space-y-9">
        <div className="space-y-2">
          <Reveal>
            <ScriptLine>{eyebrow}</ScriptLine>
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-white drop-shadow-[0_2px_14px_rgba(12,27,58,0.18)]">
              {heading}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]">
          <ProfileCarousel images={carouselImages} />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:h-[520px] lg:grid-rows-2">
            <MusicPlayerCard music={music} />

            <TripFolderCard trip={trip} />

            <Card className="h-full min-h-[240px] overflow-hidden rounded-3xl sm:col-span-2 lg:min-h-0">
              <CardContent className="h-full">
                <SurpriseNote surprise={surprise} />
              </CardContent>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutBento;
