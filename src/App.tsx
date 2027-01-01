import { useEffect, useRef, useState, type FormEvent } from "react";
import { Calendar, Heart, MapPin, MessageCircle, Pause, Phone, Play, RotateCcw, X } from "lucide-react";
import ganeshaImg from "./assets/invitima/ganesha.webp";
import streetImg from "./assets/invitima/street.webp";
import roomImg from "./assets/invitima/room.webp";
import brideImg from "./assets/invitima/bride.webp";
import groomImg from "./assets/invitima/groom.webp";
import hallImg from "./assets/invitima/hall.webp";
import mandapImg from "./assets/invitima/mandap.webp";
import g1Img from "./assets/invitima/gallery/g1.webp";
import g2Img from "./assets/invitima/gallery/g2.webp";
import g3Img from "./assets/invitima/gallery/g3.webp";
import g4Img from "./assets/invitima/gallery/g4.webp";
import g5Img from "./assets/invitima/gallery/g5.webp";
import g6Img from "./assets/invitima/gallery/g6.webp";
import { weddingData, type Side, type WishItem } from "./data/wedding";
import { FloralVineBorder, GoldDivider, MarigoldGarlandRow } from "./components/Ornamental";
import { ScratchDateCard } from "./components/ScratchDateCard";

const MEMORIES = [
  { img: g1Img, caption: "Our first chai", rot: "-3deg" },
  { img: g2Img, caption: "Pink City walks", rot: "2.5deg" },
  { img: g3Img, caption: "Scooter days", rot: "-2deg" },
  { img: g4Img, caption: "Kite season", rot: "3deg" },
  { img: g5Img, caption: "The ring!", rot: "-2.5deg" },
  { img: g6Img, caption: "Forever starts here", rot: "2deg" },
];

export function App() {
  const [opened, setOpened] = useState(false);
  const [side, setSide] = useState<Side>(() =>
    typeof window !== "undefined" && window.location.hash === "#bride-side" ? "bride" : "groom",
  );

  const selectSide = (next: Side) => {
    setSide(next);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", next === "bride" ? "#bride-side" : "#groom-side");
    }
  };

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === "#bride-side") setSide("bride");
      else if (window.location.hash === "#groom-side") setSide("groom");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const [progress, setProgress] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [wishes, setWishes] = useState<WishItem[]>(weddingData.initialWishes);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpGuests, setRsvpGuests] = useState("2");
  const [rsvpSent, setRsvpSent] = useState(false);
  const [wishName, setWishName] = useState("");
  const [wishRel, setWishRel] = useState("");
  const [wishMsg, setWishMsg] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const firstPerson = side === "groom" ? weddingData.groom : weddingData.bride;
  const secondPerson = side === "groom" ? weddingData.bride : weddingData.groom;

  // Map vertical window scroll to horizontal panoramic pan
  useEffect(() => {
    if (!opened) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const container = containerRef.current;
        const track = trackRef.current;
        if (!container || !track) return;
        const maxScroll = Math.max(1, container.offsetHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        setProgress(pct);
        const maxX = Math.max(0, track.scrollWidth - window.innerWidth);
        track.style.transform = `translate3d(${-pct * maxX}px, 0, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [opened]);

  // Auto-play smooth pan
  useEffect(() => {
    if (!opened || !autoPlay) return;
    let raf = 0;
    const step = () => {
      const container = containerRef.current;
      if (!container) return;
      const maxScroll = container.offsetHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setAutoPlay(false);
        return;
      }
      window.scrollBy(0, 2.2);
      raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [opened, autoPlay]);

  const jumpTo = (pct: number) => {
    const container = containerRef.current;
    if (!container) return;
    const maxScroll = Math.max(1, container.offsetHeight - window.innerHeight);
    window.scrollTo({ top: pct * maxScroll, behavior: "smooth" });
  };

  const downloadICS = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "DTSTART:20270214T133000Z",
      "DTEND:20270214T183000Z",
      `SUMMARY:${firstPerson.first} & ${secondPerson.first} — Wedding Ceremony`,
      `LOCATION:${weddingData.date.venueAddress}`,
      "DESCRIPTION:We look forward to celebrating with you!",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rahul-priya-wedding.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRsvp = (e: FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;
    setRsvpSent(true);
  };

  const handleAddWish = (e: FormEvent) => {
    e.preventDefault();
    if (!wishName.trim() || !wishMsg.trim()) return;
    setWishes((prev) => [
      {
        id: `w-${Date.now()}`,
        author: wishName.trim(),
        relation: wishRel.trim() || "Well-wisher",
        message: wishMsg.trim(),
      },
      ...prev,
    ]);
    setWishName("");
    setWishRel("");
    setWishMsg("");
    setWishOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF3E6] text-[#3C2620]">
      {/* ───────── COVER OVERLAY ───────── */}
      {!opened && (
        <div className="parchment-bg fixed inset-0 z-50 flex flex-col justify-between overflow-hidden px-4 py-3 text-center">
          <div className="mx-auto w-full max-w-5xl">
            <FloralVineBorder />
          </div>

          <div className="mx-auto flex max-w-lg flex-col items-center">
            <img
              src={ganeshaImg}
              alt="Lord Ganesha on Lotus"
              className="size-24 rounded-full object-cover shadow-xs sm:size-28"
            />
            <p className="mt-2 font-devanagari text-lg text-[#7A1C2A] sm:text-xl">
              {weddingData.mantra}
            </p>
            <p className="mt-2 font-garamond text-base italic text-[#3C2620]/85 sm:text-lg">
              together with their families
            </p>
            <h1 className="mt-1 font-playfair text-4xl font-semibold italic text-[#7A1C2A] sm:text-6xl">
              {firstPerson.first}{" "}
              <span className="font-script text-5xl not-italic text-[#B88A44] sm:text-6xl">&amp;</span>{" "}
              {secondPerson.first}
            </h1>
            <p className="mt-2 font-garamond text-base italic text-[#3C2620]/85 sm:text-lg">
              invite you to celebrate their wedding
            </p>
            <p className="mt-1 font-ui text-[10px] font-semibold uppercase tracking-[0.26em] text-[#3C2620] sm:text-xs">
              {weddingData.date.venueName}
            </p>

            <button
              type="button"
              onClick={() => {
                setOpened(true);
                window.scrollTo(0, 0);
              }}
              className="mt-5 rounded-full bg-[#7A1C2A] px-8 py-3 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF3E6] shadow-lg transition hover:bg-[#5E111D]"
            >
              Open Invitation
            </button>

            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="font-ui text-[11px] text-[#3C2620]/70">Preview as</span>
              <button
                type="button"
                onClick={() => selectSide("groom")}
                className={`rounded-full px-3.5 py-1 font-ui text-[11px] font-semibold transition ${
                  side === "groom"
                    ? "bg-[#7A1C2A] text-[#FAF3E6]"
                    : "border border-[#7A1C2A]/35 text-[#7A1C2A]"
                }`}
              >
                Groom side
              </button>
              <button
                type="button"
                onClick={() => selectSide("bride")}
                className={`rounded-full px-3.5 py-1 font-ui text-[11px] font-semibold transition ${
                  side === "bride"
                    ? "bg-[#7A1C2A] text-[#FAF3E6]"
                    : "border border-[#7A1C2A]/35 text-[#7A1C2A]"
                }`}
              >
                Bride side
              </button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-5xl">
            <FloralVineBorder flip />
          </div>
        </div>
      )}

      {/* ───────── HORIZONTAL PANORAMIC HAVELI WORLD ───────── */}
      {opened && (
        <>
          <div ref={containerRef} className="relative h-[950vh] w-full">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
              <div ref={trackRef} className="flex h-full w-max will-change-transform">
                {/* SCENE 1: Haveli Street & Entrance */}
                <section className="relative flex h-full w-[100vw] min-w-[780px] shrink-0 flex-col justify-between overflow-hidden bg-[#F7E7C4]">
                  <img
                    src={streetImg}
                    alt="Rajasthani Haveli Street Entrance"
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div className="relative z-10 bg-gradient-to-b from-[#FAF3E6]/90 via-[#FAF3E6]/65 to-transparent pt-5 pb-10 text-center">
                    <p className="font-devanagari text-lg text-[#7A1C2A] sm:text-xl">
                      {weddingData.mantra}
                    </p>
                    <h2 className="mt-1 font-script text-5xl text-[#7A1C2A] sm:text-7xl">
                      You&apos;re Invited
                    </h2>
                    <div className="mx-auto mt-2 inline-block rounded-lg border-2 border-[#B88A44] bg-[#7A1C2A] px-5 py-1 font-mukta text-lg font-extrabold text-[#FDE68A] shadow-md">
                      {weddingData.haveliSign}
                    </div>
                  </div>
                  <div className="relative z-10 pb-16 text-center">
                    <span className="rounded-full bg-[#FAF3E6]/90 px-4 py-1.5 font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A1C2A] shadow-sm">
                      Scroll down or press Play →
                    </span>
                  </div>
                </section>

                {/* SCENE 2: Living Room & Save the Date */}
                <section className="relative flex h-full w-[105vw] min-w-[820px] shrink-0 items-center justify-between overflow-hidden bg-[#F7E7C4] px-10 sm:px-16">
                  <img
                    src={roomImg}
                    alt="Cozy Haveli Living Room"
                    className="absolute inset-0 size-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FAF3E6]/88 via-[#FAF3E6]/45 to-[#FAF3E6]/60" />

                  <div className="relative z-10 max-w-md rounded-2xl border border-[#B88A44]/40 bg-[#FAF3E6]/90 p-6 text-center shadow-lg backdrop-blur-xs">
                    <p className="font-devanagari text-lg text-[#7A1C2A]">
                      {weddingData.shubhVivah}
                    </p>
                    <h2 className="mt-2 font-playfair text-3xl font-semibold italic text-[#7A1C2A] sm:text-4xl">
                      {firstPerson.full}
                    </h2>
                    <p className="mt-1 font-garamond text-sm italic text-[#3C2620]/85">
                      {firstPerson.parents}
                    </p>
                    <span className="my-2 block font-script text-4xl text-[#B88A44]">&amp;</span>
                    <h2 className="font-playfair text-3xl font-semibold italic text-[#7A1C2A] sm:text-4xl">
                      {secondPerson.full}
                    </h2>
                    <p className="mt-1 font-garamond text-sm italic text-[#3C2620]/85">
                      {secondPerson.parents}
                    </p>
                    <p className="mt-3 font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A1C2A]">
                      {weddingData.date.venueName}
                    </p>
                  </div>

                  <div className="relative z-10 mr-4 sm:mr-14">
                    <ScratchDateCard />
                  </div>
                </section>

                {/* SCENE 3: Bride & Groom Portraits */}
                <section className="relative flex h-full w-[95vw] min-w-[740px] shrink-0 flex-col items-center justify-center overflow-hidden bg-[#F7E7C4] px-8">
                  <div className="absolute top-0 inset-x-0">
                    <MarigoldGarlandRow count={12} />
                  </div>
                  <div className="grid grid-cols-2 gap-8 sm:gap-14">
                    {[
                      { label: "THE BRIDE", person: weddingData.bride, img: brideImg },
                      { label: "THE GROOM", person: weddingData.groom, img: groomImg },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col items-center text-center">
                        <div className="carved-arch-frame h-64 w-48 overflow-hidden rounded-t-full bg-[#FBF5EA] sm:h-80 sm:w-60">
                          <img
                            src={item.img}
                            alt={item.person.full}
                            className="size-full object-cover"
                          />
                        </div>
                        <span className="mt-3 font-ui text-[10px] font-semibold tracking-[0.28em] text-[#B88A44]">
                          {item.label}
                        </span>
                        <h3 className="mt-1 font-playfair text-2xl font-semibold italic text-[#7A1C2A] sm:text-3xl">
                          {item.person.full}
                        </h3>
                      </div>
                    ))}
                  </div>
                  <div className="haveli-tile-floor absolute bottom-0 inset-x-0 h-14" />
                </section>

                {/* SCENE 4: Our Families */}
                <section className="relative flex h-full w-[95vw] min-w-[740px] shrink-0 flex-col items-center justify-center overflow-hidden bg-[#FAF3E6] px-8">
                  <h2 className="font-script text-5xl text-[#7A1C2A] sm:text-6xl">Our Families</h2>
                  <p className="font-garamond text-lg italic text-[#3C2620]/80">
                    two families, one celebration
                  </p>
                  <GoldDivider />

                  <div className="mt-4 grid grid-cols-2 gap-8 sm:gap-14">
                    {[
                      { tag: "THE BRIDE'S FAMILY", fam: weddingData.bride },
                      { tag: "THE GROOM'S FAMILY", fam: weddingData.groom },
                    ].map((f) => (
                      <div
                        key={f.tag}
                        className="carved-arch-frame flex w-60 flex-col items-center rounded-t-[7rem] bg-[#FBF5EA] px-5 pt-9 pb-7 text-center sm:w-72"
                      >
                        <span className="font-ui text-[9px] font-semibold tracking-[0.25em] text-[#B88A44]">
                          {f.tag}
                        </span>
                        <h3 className="mt-1 font-script text-3xl text-[#7A1C2A] sm:text-4xl">
                          {f.fam.familyName}
                        </h3>
                        <GoldDivider />
                        <dl className="mt-2 space-y-2.5">
                          {f.fam.members.map((m) => (
                            <div key={m.name}>
                              <dt className="font-ui text-[9px] font-semibold tracking-[0.22em] text-[#B88A44]">
                                {m.role}
                              </dt>
                              <dd className="font-garamond text-lg font-medium text-[#3C2620]">
                                {m.name}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                  <div className="haveli-tile-floor absolute bottom-0 inset-x-0 h-14" />
                </section>

                {/* SCENE 5: Our Love Story */}
                <section className="relative flex h-full w-[105vw] min-w-[820px] shrink-0 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#E5B293]/45 via-[#FAF3E6] to-[#D9A082]/35 px-10">
                  <h2 className="font-script text-5xl text-[#7A1C2A] sm:text-6xl">
                    Our Love Story
                  </h2>
                  <p className="font-garamond text-lg italic text-[#3C2620]/80">
                    How it all began
                  </p>
                  <GoldDivider />

                  <div className="relative mt-6 w-full max-w-4xl pt-6">
                    <div className="absolute top-2 inset-x-4 h-0.5 bg-[#B88A44]/60" />
                    <div className="grid grid-cols-3 gap-5">
                      {weddingData.loveStory.map((m, idx) => (
                        <article
                          key={m.num}
                          className="hanging-sway relative rounded-xl border border-[#B88A44]/50 bg-[#FFFDF8] p-5 text-center shadow-lg"
                          style={{ animationDelay: `${idx * 0.4}s` }}
                        >
                          <span className="absolute -top-5 left-1/2 -translate-x-1/2 h-5 w-0.5 bg-[#B88A44]" />
                          <span className="font-playfair text-3xl font-semibold text-[#B88A44]/70">
                            {m.num}
                          </span>
                          <p className="mt-1 font-ui text-[9px] font-semibold tracking-[0.22em] text-[#7A1C2A]">
                            {m.date}
                          </p>
                          <h3 className="mt-1 font-script text-3xl text-[#7A1C2A]">{m.title}</h3>
                          <p className="mt-2 font-garamond text-base leading-snug text-[#3C2620]/85">
                            {m.text}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>

                {/* SCENE 6: Our Moments (Polaroid Gallery) */}
                <section className="relative flex h-full w-[110vw] min-w-[880px] shrink-0 flex-col items-center justify-center overflow-hidden bg-[#FAF3E6] px-10">
                  <h2 className="font-script text-5xl text-[#7A1C2A] sm:text-6xl">Our Moments</h2>
                  <p className="font-garamond text-lg italic text-[#3C2620]/80">
                    a few memories before forever
                  </p>
                  <GoldDivider />

                  <div className="relative mt-6 w-full max-w-6xl pt-5">
                    <div className="absolute top-2 inset-x-0 h-0.5 bg-[#5A3828]/50" />
                    <div className="grid grid-cols-6 gap-4">
                      {MEMORIES.map((m) => (
                        <figure
                          key={m.caption}
                          style={{ transform: `rotate(${m.rot})` }}
                          className="relative rounded-md border border-[#E5D5BE] bg-white p-2 pb-3 text-center shadow-lg"
                        >
                          <span className="mx-auto -mt-4 mb-1.5 block h-3.5 w-2 rounded-xs bg-[#B88A44]" />
                          <img
                            src={m.img}
                            alt={m.caption}
                            className="aspect-square w-full rounded-xs object-cover"
                          />
                          <figcaption className="mt-1.5 font-script text-xl text-[#7A1C2A]">
                            {m.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </section>

                {/* SCENE 7: The Festivities */}
                <section className="relative flex h-full w-[115vw] min-w-[920px] shrink-0 flex-col items-center justify-center overflow-hidden bg-[#F7E7C4] px-10">
                  <img
                    src={hallImg}
                    alt="Festivities Celebration Hall"
                    className="absolute inset-0 size-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-[#FAF3E6]/55" />

                  <div className="relative z-10 w-full max-w-5xl text-center">
                    <h2 className="font-script text-5xl text-[#7A1C2A] sm:text-6xl">
                      The Festivities
                    </h2>
                    <p className="font-garamond text-lg italic text-[#3C2620]">
                      come early, stay late, dance a lot
                    </p>
                    <GoldDivider />

                    <div className="mt-5 grid grid-cols-4 gap-4">
                      {weddingData.events.map((ev, idx) => (
                        <div
                          key={ev.id}
                          className="hanging-sway rounded-b-2xl border-t-4 bg-[#FFFDF8]/95 px-4 py-5 text-center shadow-xl"
                          style={{
                            borderColor: ev.color,
                            animationDelay: `${idx * 0.35}s`,
                          }}
                        >
                          <h3 className="font-script text-4xl text-[#7A1C2A]">{ev.name}</h3>
                          <p className="mt-2 font-ui text-[10px] font-semibold tracking-[0.18em] text-[#B88A44]">
                            {ev.dayDate}
                          </p>
                          <p className="mt-1 font-ui text-xs font-bold text-[#3C2620]">{ev.time}</p>
                          <p className="mt-2 font-garamond text-sm leading-snug text-[#3C2620]/85">
                            {ev.venue}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* SCENE 8: The Wedding Mandap */}
                <section className="relative flex h-full w-[100vw] min-w-[780px] shrink-0 items-center justify-center overflow-hidden bg-[#EAB8AE]/40 px-8">
                  <img
                    src={mandapImg}
                    alt="Pink Sandstone Courtyard Wedding Mandap"
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#3C2620]/25" />

                  <div className="relative z-10 max-w-md rounded-2xl border-2 border-[#B88A44] bg-[#FAF3E6]/95 px-8 py-7 text-center shadow-2xl">
                    <p className="font-devanagari text-lg text-[#7A1C2A]">शुभ विवाह</p>
                    <h2 className="mt-1 font-script text-5xl text-[#7A1C2A] sm:text-6xl">Wedding</h2>
                    <GoldDivider />
                    <p className="font-ui text-xs font-semibold tracking-[0.2em] text-[#7A1C2A]">
                      {weddingData.date.day}, {weddingData.date.dayNum} {weddingData.date.month}{" "}
                      {weddingData.date.year}
                    </p>
                    <p className="mt-1 font-ui text-[11px] font-bold tracking-[0.22em] text-[#B88A44]">
                      {weddingData.date.muhurat}
                    </p>
                    <p className="mt-2 font-garamond text-base italic text-[#3C2620]/80">
                      Dress code · {weddingData.date.dressCode}
                    </p>
                    <p className="mt-2 font-garamond text-lg font-medium text-[#3C2620]">
                      {weddingData.date.venueAddress}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        weddingData.date.mapQuery,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#7A1C2A] px-6 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF3E6] shadow-md transition hover:bg-[#5E111D]"
                    >
                      <MapPin className="size-3.5" />
                      View on Map
                    </a>
                  </div>
                </section>

                {/* SCENE 9: Wishes Wall */}
                <section className="parchment-bg relative flex h-full w-[95vw] min-w-[740px] shrink-0 flex-col items-center justify-center overflow-hidden px-8">
                  <h2 className="font-script text-5xl text-[#7A1C2A] sm:text-6xl">Wishes Wall</h2>
                  <p className="font-garamond text-lg italic text-[#3C2620]/80">
                    Blessings for the couple
                  </p>
                  <button
                    type="button"
                    onClick={() => setWishOpen(true)}
                    className="mt-3 rounded-full bg-[#7A1C2A] px-6 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF3E6] shadow-md transition hover:bg-[#5E111D]"
                  >
                    Leave a Wish
                  </button>

                  <div className="mt-6 grid max-w-4xl grid-cols-3 gap-4">
                    {wishes.slice(0, 3).map((w) => (
                      <article
                        key={w.id}
                        className="relative rounded-xl border border-[#B88A44]/40 bg-[#FFFDF8] p-5 text-center shadow-md"
                      >
                        <span className="mx-auto mb-2 grid size-8 place-items-center rounded-full bg-[#7A1C2A] text-[#FAF3E6]">
                          <Heart className="size-4 fill-current" />
                        </span>
                        <h3 className="font-script text-2xl text-[#7A1C2A]">{w.author}</h3>
                        <p className="font-ui text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B88A44]">
                          {w.relation}
                        </p>
                        <p className="mt-2 font-garamond text-base italic text-[#3C2620]/85">
                          &ldquo;{w.message}&rdquo;
                        </p>
                      </article>
                    ))}
                  </div>
                </section>

                {/* SCENE 10: Closing / RSVP / Contacts */}
                <section className="parchment-bg relative flex h-full w-[100vw] min-w-[780px] shrink-0 flex-col justify-between overflow-hidden px-6 py-4 text-center">
                  <div className="mx-auto w-full max-w-5xl">
                    <FloralVineBorder />
                  </div>

                  <div className="mx-auto flex max-w-xl flex-col items-center">
                    <p className="font-devanagari text-lg text-[#7A1C2A]">दर्शनाभिलाषी</p>
                    <p className="font-garamond text-base italic text-[#3C2620]/80">
                      we look forward to celebrating with you
                    </p>
                    <h2 className="mt-1 font-playfair text-4xl font-semibold italic text-[#7A1C2A] sm:text-5xl">
                      {firstPerson.first} &amp; {secondPerson.first}
                    </h2>
                    <span className="mt-2 rounded-sm bg-[#7A1C2A] px-5 py-1 font-playfair text-sm italic text-[#FAF3E6]">
                      #{firstPerson.first}Weds{secondPerson.first}
                    </span>

                    <p className="mt-3 font-ui text-[9px] font-semibold tracking-[0.26em] text-[#B88A44]">
                      WITH BEST COMPLIMENTS FROM
                    </p>
                    <p className="mt-1 font-garamond text-sm text-[#3C2620]">
                      {firstPerson.members.map((m) => m.name).join(" · ")}
                    </p>

                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setRsvpOpen(true)}
                        className="rounded-full bg-[#7A1C2A] px-6 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF3E6] shadow-md transition hover:bg-[#5E111D]"
                      >
                        RSVP Now
                      </button>
                      <button
                        type="button"
                        onClick={downloadICS}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#7A1C2A] px-5 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A1C2A] transition hover:bg-[#7A1C2A]/10"
                      >
                        <Calendar className="size-3.5" />
                        Add to Calendar
                      </button>
                      <button
                        type="button"
                        onClick={() => setWishOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#7A1C2A]/50 px-5 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A1C2A]"
                      >
                        <Heart className="size-3.5" />
                        Leave a Wish
                      </button>
                    </div>

                    <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-3">
                      {[weddingData.groom.contact, weddingData.bride.contact].map((c) => (
                        <div
                          key={c.name}
                          className="rounded-xl border border-[#B88A44]/45 bg-[#FFFDF8] p-3 text-center shadow-xs"
                        >
                          <p className="font-ui text-[8px] font-semibold tracking-[0.2em] text-[#B88A44]">
                            {c.role}
                          </p>
                          <p className="font-garamond text-base font-semibold text-[#3C2620]">
                            {c.name}
                          </p>
                          <p className="font-ui text-[10px] text-[#3C2620]/75">{c.phone}</p>
                          <div className="mt-2 flex justify-center gap-2">
                            <a
                              href={`tel:${c.phone.replace(/\s/g, "")}`}
                              className="inline-flex items-center gap-1 rounded-full border border-[#7A1C2A]/40 px-2.5 py-1 font-ui text-[9px] font-semibold text-[#7A1C2A]"
                            >
                              <Phone className="size-2.5" /> Call
                            </a>
                            <a
                              href={`https://wa.me/${c.phone.replace(/\D/g, "")}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[#7A1C2A] px-2.5 py-1 font-ui text-[9px] font-semibold text-[#FAF3E6]"
                            >
                              <MessageCircle className="size-2.5" /> WhatsApp
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpTo(0)}
                      className="mt-3 inline-flex items-center gap-1.5 font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A1C2A]"
                    >
                      <RotateCcw className="size-3" /> Watch Again
                    </button>
                  </div>

                  <div className="mx-auto w-full max-w-5xl pb-12">
                    <FloralVineBorder flip />
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* ───────── BOTTOM FLOATING CONTROL BAR ───────── */}
          <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#B88A44]/55 bg-[#FAF3E6]/95 px-4 py-2 shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? "Pause auto-scroll" : "Play automatically"}
              className="grid size-8 place-items-center rounded-full bg-white text-[#7A1C2A] shadow-xs transition hover:scale-105"
            >
              {autoPlay ? <Pause className="size-4" /> : <Play className="size-4 fill-current" />}
            </button>

            <div
              role="slider"
              aria-label="Story progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              tabIndex={0}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                jumpTo(pct);
              }}
              className="relative h-2 w-36 cursor-pointer overflow-hidden rounded-full bg-[#B88A44]/25 sm:w-56"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#B88A44] to-[#7A1C2A]"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => setRsvpOpen(true)}
              className="rounded-full bg-[#7A1C2A] px-4 py-1.5 font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF3E6] transition hover:bg-[#5E111D]"
            >
              RSVP
            </button>
          </div>
        </>
      )}

      {/* ───────── RSVP MODAL ───────── */}
      {rsvpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="relative w-full max-w-md rounded-2xl border-2 border-[#B88A44] bg-[#FAF3E6] p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setRsvpOpen(false);
                setRsvpSent(false);
              }}
              aria-label="Close RSVP"
              className="absolute top-3 right-3 rounded-full p-1 text-[#7A1C2A] hover:bg-[#7A1C2A]/10"
            >
              <X className="size-5" />
            </button>
            <h3 className="font-script text-4xl text-[#7A1C2A]">RSVP</h3>
            {rsvpSent ? (
              <p className="mt-4 font-garamond text-xl text-[#3C2620]">
                Thank you, {rsvpName}! Your presence ({rsvpGuests} guests) is confirmed.
              </p>
            ) : (
              <form onSubmit={handleRsvp} className="mt-4 space-y-3 text-left">
                <div>
                  <label className="font-ui text-[10px] font-semibold uppercase tracking-wider text-[#7A1C2A]">
                    Your Name
                  </label>
                  <input
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1 w-full rounded-lg border border-[#B88A44]/50 bg-white px-3 py-2 font-garamond text-base outline-none focus:border-[#7A1C2A]"
                  />
                </div>
                <div>
                  <label className="font-ui text-[10px] font-semibold uppercase tracking-wider text-[#7A1C2A]">
                    Number of Guests
                  </label>
                  <select
                    value={rsvpGuests}
                    onChange={(e) => setRsvpGuests(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#B88A44]/50 bg-white px-3 py-2 font-garamond text-base outline-none"
                  >
                    {["1", "2", "3", "4", "5+"].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#7A1C2A] py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF3E6]"
                >
                  Confirm Attendance
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ───────── LEAVE A WISH MODAL ───────── */}
      {wishOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="relative w-full max-w-md rounded-2xl border-2 border-[#B88A44] bg-[#FAF3E6] p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setWishOpen(false)}
              aria-label="Close wish form"
              className="absolute top-3 right-3 rounded-full p-1 text-[#7A1C2A] hover:bg-[#7A1C2A]/10"
            >
              <X className="size-5" />
            </button>
            <h3 className="font-script text-4xl text-[#7A1C2A]">Leave a Wish</h3>
            <form onSubmit={handleAddWish} className="mt-4 space-y-3 text-left">
              <input
                required
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-lg border border-[#B88A44]/50 bg-white px-3 py-2 font-garamond text-base outline-none focus:border-[#7A1C2A]"
              />
              <input
                value={wishRel}
                onChange={(e) => setWishRel(e.target.value)}
                placeholder="Relation (e.g. Bride's Friend)"
                className="w-full rounded-lg border border-[#B88A44]/50 bg-white px-3 py-2 font-garamond text-base outline-none focus:border-[#7A1C2A]"
              />
              <textarea
                required
                rows={3}
                value={wishMsg}
                onChange={(e) => setWishMsg(e.target.value)}
                placeholder="Write your blessing for Rahul & Priya..."
                className="w-full rounded-lg border border-[#B88A44]/50 bg-white px-3 py-2 font-garamond text-base outline-none focus:border-[#7A1C2A]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#7A1C2A] py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF3E6]"
              >
                Post Blessing
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
