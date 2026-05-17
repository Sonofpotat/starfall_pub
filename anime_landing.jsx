import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Sparkles, Star, Wand2 } from "lucide-react";

// Files are expected directly in /public, for example /hero.png, /card-mia.png
const img = (name) => `/${name}`;

const characters = [
  {
    name: "Lunaria",
    role: "Star Oracle",
    quote: "A silver-haired oracle who can hear the first note of a star before it falls.",
    card: img("card-lunaria.png"),
    stand: img("stand-lunaria.png"),
    accent: "from-violet-200 to-fuchsia-400",
    cardPosition: "center 30%",
  },
  {
    name: "Mia",
    role: "Rose Knight",
    quote: "A rose-clad knight whose gentle smile hides a blade bright enough to cut fate.",
    card: img("card-mia.png"),
    stand: img("stand-mia.png"),
    accent: "from-pink-200 to-rose-400",
    cardPosition: "center 30%",
  },
  {
    name: "Ceres",
    role: "Night Witch",
    quote: "A night-born witch carrying a forbidden constellation behind her violet eyes.",
    card: img("card-ceres.png"),
    stand: img("stand-ceres.png"),
    accent: "from-indigo-200 to-purple-500",
    cardPosition: "center 30%",
  },
  {
    name: "Iris",
    role: "Moon Archer",
    quote: "A moonlit archer watching the sky bridges from the quiet edge of dawn.",
    card: img("card-iris.png"),
    stand: img("stand-iris.png"),
    accent: "from-slate-100 to-blue-300",
    cardPosition: "center 30%",
  },
  {
    name: "Fiona",
    role: "Sky Healer",
    quote: "A sky healer whose magic gathers broken light and makes it bloom again.",
    card: img("card-fiona.png"),
    stand: img("stand-fiona.png"),
    accent: "from-amber-100 to-pink-300",
    cardPosition: "center 30%",
  },
];

const worlds = [
  {
    title: "Sakura Veil",
    subtitle: "A spring realm where wishes drift upward with every falling petal.",
    image: img("bg-sakura.png"),
  },
  {
    title: "Nocturne Citadel",
    subtitle: "Moonlit towers, violet rites, and secrets kept beneath a sleepless sky.",
    image: img("bg-night.png"),
  },
  {
    title: "Emberlake",
    subtitle: "A golden lake where floating bridges lead toward the last fire of dusk.",
    image: img("bg-sunset.png"),
  },
  {
    title: "Crystal Garden",
    subtitle: "A frozen sanctuary where silence glimmers like snow beneath the stars.",
    image: img("bg-ice.png"),
  },
];

function Nav() {
  return (
    <div className="fixed left-0 right-0 top-0 z-50 px-5 py-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/15 bg-[#090719]/70 px-5 py-3 text-white shadow-2xl backdrop-blur-2xl">
        <div className="flex items-center gap-3 font-semibold tracking-[0.18em]">
          <Sparkles className="h-5 w-5 text-pink-200" /> STARFALL
        </div>
        <div className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          <a href="#characters" className="transition hover:text-white">Characters</a>
          <a href="#world" className="transition hover:text-white">World</a>
          <a href="#story" className="transition hover:text-white">Story</a>
          <a href="#join" className="transition hover:text-white">News</a>
        </div>
        <button className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#231636] shadow-xl transition hover:scale-105 md:block">
          Pre-register
        </button>
        <Menu className="h-5 w-5 md:hidden" />
      </div>
    </div>
  );
}

function Petals() {
  const petals = useMemo(() => Array.from({ length: 34 }, (_, i) => i), []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {petals.map((i) => {
        const size = 8 + (i % 5) * 3;
        return (
          <motion.span
            key={i}
            className="absolute block rounded-[70%_30%_70%_30%] bg-pink-200/70 shadow-[0_0_12px_rgba(244,114,182,0.35)]"
            style={{
              left: `${(i * 29) % 100}%`,
              top: `${-10 - (i % 9) * 8}%`,
              width: size,
              height: size * 0.58,
              filter: "blur(0.15px)",
            }}
            animate={{
              y: [0, 980],
              x: [0, i % 2 ? 90 : -90, i % 3 ? 30 : -30],
              rotate: [0, i % 2 ? 220 : -220, i % 3 ? 420 : -420],
              opacity: [0, 0.75, 0.35, 0],
            }}
            transition={{
              duration: 18 + (i % 8),
              repeat: Infinity,
              delay: i * 0.65,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.045]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const girlY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const girlScale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-[#090716]">
      <motion.img
        src={img("hero.png")}
        alt="Anime fantasy world"
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05030d]/82 via-[#05030d]/28 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080412]/55 via-transparent to-black/20" />

      <motion.img
        src={img("magic-ring.png")}
        alt=""
        style={{ rotate: ringRotate }}
        className="pointer-events-none absolute right-[13%] top-[25%] hidden h-[430px] w-[430px] object-contain opacity-45 mix-blend-screen blur-[0.2px] md:block"
      />

      <motion.img
        src={characters[0].stand}
        alt="Lunaria"
        style={{ y: girlY, scale: girlScale }}
        className="pointer-events-none absolute bottom-[-3%] right-[10%] hidden max-h-[78vh] object-contain drop-shadow-[0_35px_70px_rgba(30,15,55,0.55)] lg:block"
      />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 flex min-h-screen items-center px-6 pt-24">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-xl">
              <Star className="h-4 w-4 text-pink-200" /> The Starfall Covenant
            </div>
            <h1 className="text-6xl font-light leading-[1.02] tracking-[-0.06em] text-white drop-shadow-2xl md:text-8xl">
              Where fallen stars awaken.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
              Beyond the mirror-lake, five heroines answer the call of a fading constellation.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#characters" className="rounded-full bg-gradient-to-r from-fuchsia-400 to-purple-500 px-7 py-3 font-semibold text-white shadow-[0_18px_50px_rgba(217,70,239,0.35)] transition hover:scale-105">
                Meet the heroines
              </a>
              <a href="#world" className="rounded-full border border-white/25 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur-xl transition hover:scale-105 hover:bg-white/15">
                Enter Starfall
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/70">
        Scroll
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </div>
    </section>
  );
}

function Characters() {
  const [active, setActive] = useState(0);
  const activeCharacter = characters[active];
  const activeWorld = worlds[active % worlds.length];

  return (
    <section id="characters" className="relative min-h-screen scroll-mt-0 overflow-hidden bg-[#0b0715] px-6 py-32 text-white">
      <AnimatePresence mode="wait">
        <motion.img
          key={activeWorld.image}
          src={activeWorld.image}
          alt=""
          initial={{ opacity: 0, scale: 1.04, filter: "blur(14px)" }}
          animate={{ opacity: 0.55, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(14px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#080412]/90 via-[#080412]/65 to-[#080412]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080412] via-transparent to-[#080412]/55" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#080412] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#080412] to-transparent" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-14rem)] max-w-7xl gap-10 pt-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <motion.div
            key={activeCharacter.name + "copy"}
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-pink-100 backdrop-blur-xl">
              <Sparkles className="h-4 w-4" /> Characters
            </div>
            <h2 className="text-5xl font-light leading-[0.98] tracking-[-0.06em] md:text-7xl">
              Choose your star.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/68">
              Choose a companion bound by starlight. Each heroine carries a fragment of the sky, and each vow reshapes the world around you.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {characters.map((character, index) => (
              <motion.button
                key={character.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                className={`group relative h-40 overflow-hidden rounded-[1.25rem] border text-left shadow-2xl transition-all duration-700 ease-out hover:-translate-y-1.5 hover:scale-[1.025] ${
                  active === index ? "border-pink-200/90 ring-4 ring-pink-200/20" : "border-white/15"
                }`}
              >
                <img
                  src={character.card}
                  alt={character.name}
                  style={{ objectPosition: character.cardPosition || "center 42%" }}
                  className="absolute inset-0 h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080717]/92 via-[#080717]/20 to-transparent" />
                <div className="absolute bottom-0 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{character.role}</div>
                  <div className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-white">{character.name}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="relative min-h-[620px] overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/10 shadow-[0_45px_140px_rgba(0,0,0,0.42)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeWorld.image + "panel"}
              src={activeWorld.image}
              alt=""
              initial={{ opacity: 0, scale: 1.08, filter: "blur(18px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.04, filter: "blur(18px)" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-[#080717]/78 via-[#080717]/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080717]/95 via-transparent to-[#080717]/20" />

          <motion.img
            src={img("magic-ring.png")}
            alt=""
            animate={{ rotate: 360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[9%] right-[10%] h-[330px] w-[330px] object-contain opacity-28 mix-blend-screen"
          />

          <AnimatePresence initial={false}>
            <motion.img
              key={activeCharacter.name}
              src={activeCharacter.stand}
              alt={activeCharacter.name}
              initial={{ opacity: 0, x: 28, scale: 0.992, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -18, scale: 1.006, filter: "blur(10px)" }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-[-28px] right-[5%] z-10 max-h-[660px] object-contain drop-shadow-[0_42px_90px_rgba(0,0,0,0.55)]"
            />
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCharacter.name + "info"}
              initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-7 left-7 z-20 max-w-sm rounded-[1.7rem] border border-white/15 bg-black/30 p-6 text-white shadow-2xl backdrop-blur-2xl"
            >
              <div className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-pink-200">{activeCharacter.role}</div>
              <h3 className="text-5xl font-light tracking-[-0.06em]">{activeCharacter.name}</h3>
              <p className="mt-4 leading-7 text-white/72">{activeCharacter.quote}</p>
              <button className="mt-6 inline-flex items-center gap-3 border-b border-white/50 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
                View profile <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ScrollShowcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  React.useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      const next = Math.min(characters.length - 1, Math.floor(latest * (characters.length - 0.001)));
      setActive(next);
    });
  }, [scrollYProgress]);

  const activeCharacter = characters[active];
  const bg = worlds[active % worlds.length].image;
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const standY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.09]);

  return (
    <section ref={ref} data-free-scroll="true" className="relative h-[520vh] bg-[#080717]">
      <div className="sticky top-0 h-screen overflow-hidden text-white">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-32 bg-gradient-to-b from-[#080717] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t from-[#080717] to-transparent" />
        <AnimatePresence initial={false}>
          <motion.img
            key={bg}
            src={bg}
            alt=""
            initial={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ scale: bgScale }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#05030d]/88 via-[#05030d]/45 to-[#05030d]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080717] via-transparent to-[#080717]/35" />

        <motion.div
          style={{ width: progressWidth }}
          className="absolute left-0 top-0 z-20 h-1 bg-gradient-to-r from-pink-300 via-fuchsia-400 to-violet-300"
        />

        <div className="relative z-10 mx-auto grid h-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-24 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            key={activeCharacter.name + "text"}
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/75 backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-pink-200" /> Starlit chapter {active + 1}
            </div>
            <div className="mb-5 text-xs font-bold uppercase tracking-[0.34em] text-pink-200">{activeCharacter.role}</div>
            <h2 className="text-6xl font-light leading-[0.95] tracking-[-0.07em] md:text-8xl">
              {activeCharacter.name}
            </h2>
            <p className="mt-7 max-w-lg text-lg leading-8 text-white/72">{activeCharacter.quote}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              {characters.map((character, index) => (
                <button
                  key={character.name}
                  onClick={() => setActive(index)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    active === index
                      ? "border-pink-200 bg-white text-[#211329]"
                      : "border-white/15 bg-white/10 text-white/65 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")} {character.name}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="relative hidden h-[78vh] items-end justify-center lg:flex">
            <motion.img
              src={img("magic-ring.png")}
              alt=""
              style={{ rotate: ringRotate }}
              className="absolute bottom-[12%] h-[520px] w-[520px] object-contain opacity-35 mix-blend-screen"
            />
            <motion.div
              key={activeCharacter.name + "glow"}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute bottom-[8%] h-[360px] w-[360px] rounded-full bg-gradient-to-br ${activeCharacter.accent} opacity-25 blur-3xl`}
            />
            <motion.div style={{ y: standY }} className="relative z-10 flex h-full w-full items-end justify-center">
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeCharacter.name + "stand"}
                  src={activeCharacter.stand}
                  alt={activeCharacter.name}
                  initial={{ opacity: 0, x: 24, scale: 0.98, filter: "blur(6px)" }}
                  animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: -18, scale: 1.01, filter: "blur(8px)" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 max-h-[82vh] object-contain drop-shadow-[0_40px_90px_rgba(0,0,0,0.65)]"
                />
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-xs uppercase tracking-[0.24em] text-white/65 backdrop-blur-xl md:flex">
          Follow the stars
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

function SectionTransition({ from = "dark", to = "dark" }) {
  const top = from === "dark" ? "from-[#080412]" : "from-[#f7f0f5]";
  const bottom = to === "dark" ? "to-[#080717]" : "to-[#f7f0f5]";

  return (
    <div className={`pointer-events-none relative z-30 -my-24 h-48 bg-gradient-to-b ${top} via-fuchsia-950/20 ${bottom}`}>
      <div className="absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 bg-fuchsia-300/10 blur-3xl" />
      <div className="absolute inset-x-0 top-1/2 mx-auto h-px max-w-5xl -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
}

function WorldCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="group relative h-[430px] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl"
    >
      <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-[1.06]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080717]/90 via-[#080717]/15 to-transparent" />
      <div className="absolute bottom-0 p-7 text-white">
        <Wand2 className="mb-8 h-6 w-6 text-pink-200" />
        <h3 className="text-3xl font-semibold tracking-[-0.04em]">{item.title}</h3>
        <p className="mt-3 max-w-sm leading-7 text-white/70">{item.subtitle}</p>
      </div>
    </motion.div>
  );
}

function World() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section id="world" ref={ref} className="relative scroll-mt-0 overflow-hidden bg-[#080717] px-6 py-36 text-white">
      <img src={img("bg-night.png")} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-[#080717]/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(236,72,153,0.22),transparent_30%),radial-gradient(circle_at_80%_50%,rgba(96,165,250,0.18),transparent_34%)]" />
      <motion.div style={{ y }} className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <div className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-pink-200">World</div>
          <h2 className="text-5xl font-light leading-tight tracking-[-0.05em] md:text-7xl">Realms beyond the falling sky.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
            From sakura-lit sanctuaries to moonbound citadels, every realm remembers a different fragment of the Starfall myth.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {worlds.map((item, index) => (
            <WorldCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-34, 34]);
  const standY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section id="story" ref={ref} className="relative h-screen scroll-mt-0 overflow-hidden bg-[#080717] text-[#25182e]">
      <motion.img src={img("bg-night.png")} alt="Night world" style={{ y: bgY }} className="absolute inset-0 h-[130%] w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080717]/85 via-[#080717]/35 to-transparent" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
        <div className="max-w-xl text-white">
          <div className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-pink-200">Story</div>
          <h2 className="text-5xl font-light leading-tight tracking-[-0.05em] md:text-7xl">When the moon opens, the witch awakens.</h2>
          <p className="mt-6 text-lg leading-8 text-white/72">
            Ceres walks where the night is deepest, tracing forbidden constellations through the silence between worlds.
          </p>
        </div>
        <motion.div style={{ y: standY }} className="pointer-events-none absolute bottom-[-2%] right-[8%] hidden h-[82vh] w-[42vw] items-end justify-center lg:flex">
          <motion.img
            src={img("magic-ring.png")}
            alt=""
            animate={{ rotate: 360 }}
            transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[18%] h-[520px] w-[520px] object-contain opacity-60 mix-blend-screen"
          />
          <img src={img("stand-ceres.png")} alt="Ceres" className="relative z-10 max-h-full object-contain drop-shadow-[0_35px_80px_rgba(0,0,0,0.6)]" />
        </motion.div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="relative flex min-h-screen scroll-mt-0 items-center justify-center overflow-hidden bg-[#080717] px-6 py-32 text-center text-white">
      <img src={img("bg-sunset.png")} alt="Final banner" className="absolute inset-0 h-full w-full object-cover opacity-65" />
      <div className="absolute inset-0 bg-[#080717]/58" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#080717] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#080717] to-transparent" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mx-auto mb-6 w-fit rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm text-white/75 backdrop-blur-xl">
          The gates are opening
        </div>
        <h2 className="text-5xl font-light leading-tight tracking-[-0.05em] md:text-8xl">Begin your vow beneath the falling stars.</h2>
        <button className="mt-10 rounded-full bg-white px-8 py-4 font-semibold text-[#231636] shadow-2xl transition hover:scale-105">
          Answer the call
        </button>
      </div>
    </section>
  );
}

function PageAtmosphere() {
  return (
    <>
      <style>{`
        html {
          scroll-behavior: smooth;
          scroll-snap-type: none;
          scroll-padding-top: 0px;
          background: #080717;
        }

        body {
          overscroll-behavior-y: contain;
          scroll-behavior: smooth;
        }


        @media (prefers-reduced-motion: reduce) {
          html { scroll-snap-type: none; }
        }
      `}</style>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-[#080717]/70 via-[#080717]/20 to-transparent backdrop-blur-[1px]" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-12 bg-gradient-to-t from-[#080717]/60 to-transparent backdrop-blur-[1px]" />
    </>
  );
}

export default function AnimeInteractiveLanding() {
  return (
    <main className="relative min-h-screen bg-[#080717] font-sans">
      <PageAtmosphere />
      <Nav />
      <Petals />
      <Hero />
      <Characters />
      <ScrollShowcase />
      <World />
      <Story />
      <Join />
    </main>
  );
}
