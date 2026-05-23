"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";
import {
  Heart,
  Music2,
  Pause,
  Play,
  Shuffle,
  Moon,
  Sun,
  Sparkles,
  Gift,
  X,
  Volume2,
  RotateCw,
  LockKeyhole,
  Stars,
  ChevronDown
} from "lucide-react";

const initials = "S + I";
const startDate = new Date("2026-04-22T00:00:00+05:30");
const nextAnniversary = new Date("2026-06-22T00:00:00+05:30");

const story = [
  {
    title: "The First Conversation",
    image: "/memories/story-01.png",
    front: "That tiny beginning that somehow became my favorite chapter.",
    back: "I did not know one conversation could rearrange the air around me, but yours did."
  },
  {
    title: "The Late Night Talk",
    image: "/memories/story-02.png",
    front: "Sleepy voices, honest hearts, and time forgetting itself.",
    back: "Those nights made me feel chosen in the quietest, softest way."
  },
  {
    title: "The First Real Laugh",
    image: "/memories/story-03.png",
    front: "The moment your laugh became a sound I wanted to keep.",
    back: "I still replay it like a favorite song when the day feels heavy."
  },
  {
    title: "Our First Fight",
    image: "/memories/story-04.jpeg",
    front: "Even the hard moment taught me I wanted us, not just the easy parts.",
    back: "I love that we can learn each other better instead of letting distance win."
  },
  {
    title: "The First I Love You",
    image: "/memories/story-05.jpeg",
    front: "Three words, but my whole heart stood still.",
    back: "I meant it then. I mean it deeper now. I will keep meaning it carefully."
  },
  {
    title: "Our Little Universe",
    image: "/memories/story-06.jpeg",
    front: "Every ordinary moment with you turns into evidence that love is real.",
    back: "One month, and somehow you already feel like a place my heart recognizes."
  }
];

const galleryPhotos = [
  "/memories/gallery-01.jpeg",
  "/memories/gallery-02.jpeg",
  "/memories/gallery-03.png",
  "/memories/gallery-04.png",
  "/memories/gallery-05.png",
  "/memories/gallery-06.jpeg",
  "/memories/gallery-07.jpeg",
  "/memories/gallery-08.jpeg",
  "/memories/gallery-09.jpeg",
  "/memories/gallery-10.jpeg",
  "/memories/gallery-11.jpeg",
  "/memories/gallery-12.jpeg",
  "/memories/gallery-13.jpeg",
  "/memories/gallery-14.jpeg",
  "/memories/gallery-15.jpeg",
  "/memories/gallery-16.jpeg",
  "/memories/gallery-17.jpeg",
  "/memories/gallery-18.jpeg",
  "/memories/gallery-19.jpeg",
  "/memories/gallery-20.jpeg"
];

const finalePhotos = [
  "/memories/finale-01.jpeg",
  "/memories/finale-02.jpeg",
  "/memories/finale-03.jpeg",
  "/memories/finale-04.jpeg"
];

const gallery = galleryPhotos.map((image, index) => ({
  image,
  caption: [
    "My favorite kind of magic: you, just being you.",
    "A memory that still makes my heart do that silly little jump.",
    "This one belongs in the museum of reasons I smile.",
    "Proof that cute moments can be dangerously powerful.",
    "A screenshot of happiness, basically.",
    "Soft moment. Loud heartbeat.",
    "I would choose this day again.",
    "Some memories feel like warm light.",
    "Keeping this one close forever.",
    "The kind of picture that makes my whole day softer.",
    "You looking adorable like it is your full-time job.",
    "A tiny proof that my heart has excellent taste.",
    "This one feels like a saved heartbeat.",
    "One more reason my gallery is basically yours now.",
    "A little moment, a very big smile.",
    "You make still photos feel alive.",
    "This belongs in the cute evidence folder.",
    "I would pause time here for a while.",
    "My favorite view somehow keeps changing into you.",
    "This memory has permanent butterflies attached."
  ][index]
}));

const reasons = [
  "Your smile makes ordinary seconds feel cinematic.",
  "Your voice calms places in me I never knew were loud.",
  "You care in tiny details, and those details stay with me.",
  "You make me feel safe without making love feel small.",
  "You changed the color of my days.",
  "You are soft, but never ordinary.",
  "You make me want to become gentler and better.",
  "Your laugh feels like home arriving early.",
  "You understand my silence more than most people understand my words.",
  "You make distance feel survivable.",
  "You remember things that matter to me.",
  "You are beautiful in ways photos cannot hold.",
  "You make me blush like I forgot how to be normal.",
  "You give my heart somewhere sweet to go.",
  "You turn random messages into memories.",
  "You are my favorite notification.",
  "You make love feel playful, peaceful, and real.",
  "You are brave with your feelings, and I adore that.",
  "You make me excited for all the little futures.",
  "Because you are you, and that is already enough."
];

const playlist = [
  { title: "Thinking Out Loud", file: "/music/Thinking-Out-Loud.mp3", mood: "background song" },
  { title: "Perfect", file: "/music/Perfect-(Mr-Jat.in).mp3", mood: "soft forever" },
  { title: "Photograph", file: "/music/photograph.mp3", mood: "memory-coded" },
  { title: "Until I Found You", file: "/music/Until_I_Found_You.mp3", mood: "dreamy" },
  { title: "Die With A Smile", file: "/music/Lady%20Gaga,%20Bruno%20Mars%20-%20Die%20With%20A%20Smile%20(Official%20Music%20Video).mp3", mood: "cinematic" },
  { title: "Jeene Laga Hoon", file: "/music/Jeene%20Laga%20Hoon%20Lyrical%20-%20Ramaiya%20Vastavaiya_Girish%20Kumar,%20Shruti%20Haasan%20_Atif%20Aslam,%20Shreya%20Ghoshal.mp3", mood: "butterflies" }
];

const future = [
  "A cafe date where we order too much and still pretend it was reasonable.",
  "A walk under pretty lights with your hand in mine.",
  "A photo booth strip we keep like treasure.",
  "Cooking something messy and laughing at the result.",
  "A quiet night where nothing big happens, and that is exactly why it is perfect.",
  "A trip to a place that feels like a movie scene."
];

const neverSaidMessages = [
  "I was always scared of losing you.",
  "I checked my phone hoping it was you.",
  "I acted okay when I wasn't.",
  "You became important to me too fast.",
  "I still reread our old chats.",
  "Sometimes I pretend I moved on, but I haven't.",
  "You mattered more than my ego.",
  "I loved you more deeply than I knew how to express.",
  "I missed you even in moments where I was too proud to say it.",
  "Some nights, I only wanted to hear your voice and feel less alone."
];

const starMessages = [
  "Your smile fixed days you never knew were broken.",
  "You became my favorite notification.",
  "I never felt this attached to anyone before you.",
  "You made ordinary moments feel special.",
  "A part of me still smiles whenever I hear your name.",
  "You made silence feel less lonely.",
  "I loved the version of me that existed around you.",
  "You were never random to me. You felt chosen.",
  "Your care stayed with me longer than you know.",
  "I remember tiny things because they were yours.",
  "You made my phone feel like a doorway to happiness.",
  "I wanted to be better because you mattered.",
  "The smallest message from you could change my whole mood.",
  "I still think your laugh is one of my favorite sounds.",
  "You made the world feel softer without even trying.",
  "I was happiest when I knew I had you to tell.",
  "Your name still lands gently inside me.",
  "You made love feel both peaceful and electric.",
  "I cared more than my words knew how to carry.",
  "You became the person I looked for in every quiet moment.",
  "Some memories with you still glow in the dark.",
  "I never wanted to win against you. I wanted us to win.",
  "You made simple days feel worth saving.",
  "You were my safest thought on hard days.",
  "You looked beautiful even in memories my heart made blurry.",
  "I miss the comfort of being known by you.",
  "You made me believe soft love can be powerful.",
  "I wanted forever in tiny pieces with you.",
  "You were not just loved. You were deeply felt.",
  "If the sky kept secrets, yours would be the brightest.",
  "I still carry more of you than I admit.",
  "Every star here is one more way of saying I love you."
];

const skyStars = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: 6 + ((index * 23) % 88),
  top: 11 + ((index * 37) % 74),
  size: 3 + (index % 4),
  delay: (index % 8) * 0.22,
  message: starMessages[index % starMessages.length]
}));

const apologyLetter = `I know I hurt you.
I know I made mistakes, and I know hiding things from you broke your trust. If I could go back and undo all the pain I caused you, I swear I would.

But Iris... one thing I need you to know is that my love for you was never fake.

Not even for a second.

When I said "I love you," I meant it with my whole heart. Every moment I cared for you, every time I smiled because of you, every late-night thought, every memory, every feeling - it was all real.

You were never just another person to me.
You became someone my heart got attached to in a way I can't even explain.

Maybe I wasn't perfect.
Maybe I handled things badly.
Maybe I became someone who hurt the person he loved the most.

And for that, I am truly sorry.

But even after everything... I still can't stop loving you.

I can't pretend my feelings disappeared.
I can't force my heart to move on from someone it still chooses every single day.

If someday you can forgive me and give me another chance, I promise I would value it more than anything in this world.

And if you need time, I'll wait.

Because loving you never felt temporary to me.
It felt like home.

Even if the whole world changes, even if time passes, even if things become difficult... a part of me will always love you.

And honestly?

I think it always will.`;

const rainConfession = `I kept so much inside because I was scared that if I said it badly, I would lose you faster.

But silence did not protect us. It only made the love heavier.

I am sorry for the moments where I hurt you, for the times I let pride speak louder than care, and for every second you had to wonder if my heart was real.

It was real.

It still is.

I do not want to hide behind excuses. I only want to stand here, honestly, with every imperfect part of me, and tell you that loving you changed me.

You deserved softness from me. You deserved truth. You deserved someone who made you feel safe, not someone who made your heart tired.

If I could hold that hurt in my own hands and take it away from you, I would.

I cannot undo everything.

But I can say this with my whole heart:

I loved you genuinely. I still do.`;

function useCountdown(target: Date) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const firstTick = window.setTimeout(() => setNow(new Date()), 0);
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(firstTick);
      window.clearInterval(timer);
    };
  }, []);

  if (!now) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };
  }

  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`photo-placeholder flex h-full min-h-[220px] w-full items-center justify-center overflow-hidden ${className}`}>
        <div className="px-6 text-center">
          <Heart className="mx-auto mb-3 h-8 w-8 fill-white/70 text-white" />
          <p className="text-sm font-semibold text-rosewine">Replace with {src.replace("/memories/", "")}</p>
        </div>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`h-full w-full object-cover ${className}`} />;
}

function ThreeHearts() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const host = ref.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, host.clientWidth / host.clientHeight, 0.1, 100);
    camera.position.z = 7;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.SphereGeometry(0.035, 12, 12);
    const material = new THREE.MeshBasicMaterial({ color: 0xff8fb7, transparent: true, opacity: 0.82 });

    for (let i = 0; i < 360; i += 1) {
      const t = (i / 360) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3) * 0.08;
      const y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.08;
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x + (Math.random() - 0.5) * 0.08, y + (Math.random() - 0.5) * 0.08, (Math.random() - 0.5) * 2.2);
      group.add(mesh);
    }

    const stars = new THREE.Points(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          Array.from({ length: 900 }, () => (Math.random() - 0.5) * 18),
          3
        )
      ),
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.018, transparent: true, opacity: 0.55 })
    );
    scene.add(stars);

    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      group.rotation.y += 0.004;
      group.rotation.z = Math.sin(Date.now() * 0.0008) * 0.08;
      stars.rotation.y -= 0.0008;
      renderer.render(scene, camera);
    };
    tick();

    const resize = () => {
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      host.replaceChildren();
    };
  }, []);

  return <div ref={ref} className="pointer-events-none fixed inset-0 z-0 opacity-70" aria-hidden />;
}

function playSoftHeartbeat() {
  const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return;
  const context = new AudioContextClass();
  const gain = context.createGain();
  gain.gain.value = 0.0001;
  gain.connect(context.destination);

  [0, 0.24].forEach((offset, index) => {
    const osc = context.createOscillator();
    const noteGain = context.createGain();
    osc.type = "sine";
    osc.frequency.value = index === 0 ? 64 : 48;
    osc.connect(noteGain);
    noteGain.connect(gain);
    noteGain.gain.setValueAtTime(0.0001, context.currentTime + offset);
    noteGain.gain.exponentialRampToValueAtTime(index === 0 ? 0.09 : 0.065, context.currentTime + offset + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + offset + 0.28);
    osc.start(context.currentTime + offset);
    osc.stop(context.currentTime + offset + 0.34);
  });

  window.setTimeout(() => context.close(), 900);
}

function ThingsNeverSaidSection() {
  const [openCards, setOpenCards] = useState<number[]>([]);

  return (
    <section className="never-said-section relative overflow-hidden bg-[#090407] px-5 py-28 text-white md:px-12">
      <div className="rain-veil opacity-45" />
      <div className="cinematic-vignette" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(181,29,70,0.36),transparent_20rem),radial-gradient(circle_at_16%_70%,rgba(255,171,201,0.12),transparent_22rem),linear-gradient(180deg,#12050a_0%,#050305_100%)]" />
      {Array.from({ length: 42 }, (_, i) => (
        <span
          key={i}
          className="emotional-dust"
          style={{
            left: `${(i * 19) % 100}%`,
            top: `${(i * 31) % 100}%`,
            animationDelay: `${(i % 9) * 0.5}s`
          }}
        />
      ))}
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionTitle kicker="hidden heart pages" title="Things I Never Said Out Loud" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-8 text-pink-100/68">
          Tap a locked page. Let it open slowly, like something that waited too long to be brave.
        </p>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {neverSaidMessages.map((message, index) => {
            const isOpen = openCards.includes(index);
            return (
              <motion.button
                key={message}
                data-rise
                onClick={() => {
                  setOpenCards((cards) => (cards.includes(index) ? cards : [...cards, index]));
                  playSoftHeartbeat();
                }}
                whileHover={{ y: -6 }}
                className={`hidden-heart-card group min-h-64 rounded-[1.25rem] p-5 text-left transition duration-700 ${isOpen ? "is-open" : ""}`}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.28em] text-pink-100/58">unsaid {String(index + 1).padStart(2, "0")}</span>
                  <LockKeyhole className={`h-5 w-5 text-pink-200 transition ${isOpen ? "scale-0 opacity-0" : "opacity-80"}`} />
                </div>
                {isOpen ? (
                  <p className="typewriter-reveal font-hand text-3xl leading-tight text-pink-50 md:text-[2.15rem]">{message}</p>
                ) : (
                  <div className="select-none blur-[5px]">
                    <p className="font-hand text-3xl leading-tight text-pink-100/42">This was hidden inside me for longer than it should have been.</p>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InteractiveNightSkySection() {
  const [activeStar, setActiveStar] = useState<(typeof skyStars)[number] | null>(null);

  return (
    <section className="night-sky-section relative flex min-h-screen items-center overflow-hidden bg-[#050816] px-5 py-24 text-white md:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_18%,rgba(170,184,255,0.24),transparent_19rem),radial-gradient(circle_at_72%_64%,rgba(255,129,190,0.13),transparent_24rem),linear-gradient(180deg,#081126_0%,#050816_55%,#100816_100%)]" />
      <motion.div
        className="moon-orb absolute right-[9%] top-[10%] h-28 w-28 rounded-full md:h-40 md:w-40"
        animate={{ x: [0, -12, 8, 0], y: [0, 8, -6, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <div className="soft-cloud cloud-one" />
      <div className="soft-cloud cloud-two" />
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-50" aria-hidden>
        <polyline points="10,38 25,22 39,32 56,20 71,35" className="constellation-line" />
        <polyline points="18,70 32,61 48,68 63,55 82,62" className="constellation-line delay" />
      </svg>
      <span className="shooting-star shooting-star-one" />
      <span className="shooting-star shooting-star-two" />

      {skyStars.map((star) => (
        <motion.button
          key={star.id}
          aria-label={`Reveal star ${star.id + 1}`}
          className="interactive-star"
          style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size }}
          animate={{ scale: [1, 1.6, 1], opacity: [0.62, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 2.6 + (star.id % 5) * 0.28, delay: star.delay }}
          whileHover={{ scale: 2.4 }}
          whileTap={{ scale: 1.3 }}
          onClick={() => {
            setActiveStar(star);
            playSoftHeartbeat();
          }}
        />
      ))}

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <p data-rise className="mb-4 text-sm font-bold uppercase tracking-[0.42em] text-blue-100/72">interactive night sky</p>
        <h2 data-rise className="font-display text-5xl font-bold leading-tight text-glow md:text-8xl">If I Could, I Would Turn Every Star Into A Reason Why I Love You.</h2>
        <p data-rise className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-50/68 md:text-lg">
          Every star has something hidden for you. Click anywhere the sky glows.
        </p>
      </div>

      <AnimatePresence>
        {activeStar && (
          <motion.div
            className="fixed inset-x-5 bottom-8 z-50 mx-auto max-w-xl rounded-[1.4rem] border border-white/20 bg-[#11162b]/78 p-6 text-white shadow-[0_0_70px_rgba(180,199,255,0.34)] backdrop-blur-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
          >
            <button aria-label="Close star message" onClick={() => setActiveStar(null)} className="absolute right-4 top-4 text-white/70">
              <X className="h-5 w-5" />
            </button>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-100/64">star confession</p>
            <p className="pr-8 font-hand text-3xl leading-tight text-pink-50 md:text-4xl">{activeStar.message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function RainConfessionScene() {
  const [started, setStarted] = useState(false);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!started) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(rainConfession.slice(0, index));
      if (index >= rainConfession.length) {
        window.clearInterval(timer);
        window.setTimeout(() => setDone(true), 900);
      }
    }, 27);
    return () => window.clearInterval(timer);
  }, [started]);

  return (
    <section className={`rain-confession relative flex min-h-screen items-center overflow-hidden bg-[#050507] px-5 py-24 text-white md:px-12 ${started ? "is-started" : ""}`}>
      <div className="storm-sky" />
      <div className="lightning-flash" />
      {started && <div className="rain-veil heavy" />}
      {started && <div className="screen-droplets" />}
      <div className="cinematic-vignette" />
      <div className="memory-ghost ghost-one"><Photo src="/memories/finale-01.jpeg" alt="fading memory" /></div>
      <div className="memory-ghost ghost-two"><Photo src="/memories/finale-02.jpeg" alt="fading memory" /></div>

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        {!started ? (
          <motion.button
            data-rise
            whileHover={{ scale: 1.04, boxShadow: "0 0 64px rgba(255, 159, 194, 0.58)" }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setStarted(true);
              setDone(false);
              setTyped("");
              playSoftHeartbeat();
            }}
            className="rounded-full border border-pink-100/30 bg-white px-8 py-5 text-sm font-extrabold uppercase tracking-[0.2em] text-rosewine shadow-glow"
          >
            Click when you&apos;re ready.
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 38, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.5 }}
            className="mx-auto max-w-4xl rounded-[1.8rem] border border-pink-100/18 bg-black/42 p-6 text-left shadow-[0_0_90px_rgba(159,50,79,0.28)] backdrop-blur-2xl md:p-10"
          >
            <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.38em] text-pink-100/58">rain confession</p>
            <p className="whitespace-pre-line font-hand text-3xl leading-[1.32] text-pink-50 md:text-4xl">
              {typed}
              {!done && <span className="ml-1 animate-pulse text-pink-200">|</span>}
            </p>
            <AnimatePresence>
              {done && (
                <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} className="mt-12 text-center">
                  <Heart className="mx-auto h-24 w-24 animate-heartbeat fill-rose-300 text-rose-200 drop-shadow-[0_0_45px_rgba(255,166,196,0.9)]" />
                  <p className="mt-7 font-display text-4xl font-bold leading-tight text-pink-100 md:text-6xl">I loved you genuinely. I still do.</p>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(16px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.5, delay: 0.35 }}
                    className="glass mx-auto mt-8 aspect-[4/5] max-w-sm overflow-hidden rounded-[1.5rem] p-3"
                  >
                    <Photo src="/memories/hero.png" alt="final cinematic reveal" className="rounded-[1.1rem]" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default function AnniversaryExperience() {
  const [entered, setEntered] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [dark, setDark] = useState(false);
  const [snow, setSnow] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof gallery)[number] | null>(null);
  const [shuffled, setShuffled] = useState(gallery);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [wheelReason, setWheelReason] = useState("Spin for a tiny love attack");
  const [quiz, setQuiz] = useState(0);
  const [surprise, setSurprise] = useState(false);
  const [held, setHeld] = useState(false);
  const [activeSong, setActiveSong] = useState(0);
  const [currentTime, setCurrentTime] = useState(() => startDate.getTime());
  const [apologyOpen, setApologyOpen] = useState(false);
  const [apologyText, setApologyText] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const synthRef = useRef<{ context: AudioContext; gain: GainNode; oscillators: OscillatorNode[] } | null>(null);
  const apologyAudioRef = useRef<{ context: AudioContext; gain: GainNode; timers: number[] } | null>(null);
  const countdown = useCountdown(nextAnniversary);
  const { scrollYProgress } = useScroll();
  const heroShift = useTransform(scrollYProgress, [0, 0.25], [0, -120]);
  const daysTogether = Math.max(1, Math.ceil((currentTime - startDate.getTime()) / 86400000));

  const startSynth = useCallback(() => {
    if (synthRef.current) return;
    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.value = 0.045;
    gain.connect(context.destination);
    const oscillators = [196, 246.94, 329.63].map((frequency) => {
      const osc = context.createOscillator();
      osc.type = "sine";
      osc.frequency.value = frequency;
      osc.connect(gain);
      osc.start();
      return osc;
    });
    synthRef.current = { context, gain, oscillators };
  }, []);

  const stopSynth = useCallback(() => {
    synthRef.current?.oscillators.forEach((osc) => osc.stop());
    synthRef.current?.context.close();
    synthRef.current = null;
  }, []);

  const stopApologyAmbience = useCallback(() => {
    apologyAudioRef.current?.timers.forEach((timer) => window.clearInterval(timer));
    apologyAudioRef.current?.gain.gain.setTargetAtTime(0, apologyAudioRef.current.context.currentTime, 0.4);
    const context = apologyAudioRef.current?.context;
    window.setTimeout(() => context?.close(), 700);
    apologyAudioRef.current = null;
  }, []);

  const startApologyAmbience = useCallback(() => {
    if (apologyAudioRef.current) return;
    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.value = 0;
    gain.connect(context.destination);
    gain.gain.linearRampToValueAtTime(0.065, context.currentTime + 2.2);

    const playTone = (frequency: number, duration: number, volume: number, type: OscillatorType) => {
      const osc = context.createOscillator();
      const noteGain = context.createGain();
      osc.type = type;
      osc.frequency.value = frequency;
      noteGain.gain.value = 0;
      osc.connect(noteGain);
      noteGain.connect(gain);
      noteGain.gain.linearRampToValueAtTime(volume, context.currentTime + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
      osc.start();
      osc.stop(context.currentTime + duration + 0.05);
    };

    const pianoTimer = window.setInterval(() => {
      const chord = Math.random() > 0.5 ? [261.63, 329.63, 392] : [220, 277.18, 329.63];
      chord.forEach((frequency, index) => {
        window.setTimeout(() => playTone(frequency, 2.8, 0.035 - index * 0.006, "triangle"), index * 90);
      });
    }, 1900);

    const heartbeatTimer = window.setInterval(() => {
      playTone(58, 0.22, 0.055, "sine");
      window.setTimeout(() => playTone(46, 0.28, 0.04, "sine"), 230);
    }, 1700);

    apologyAudioRef.current = { context, gain, timers: [pianoTimer, heartbeatTimer] };
  }, []);

  const toggleMusic = useCallback(async () => {
    const next = !musicOn;
    setMusicOn(next);
    const audio = audioRef.current;
    if (!audio) return;
    if (next) {
      try {
        await audio.play();
        stopSynth();
      } catch {
        startSynth();
      }
    } else {
      audio.pause();
      stopSynth();
    }
  }, [musicOn, startSynth, stopSynth]);

  const openApologyLetter = useCallback(() => {
    setApologyText("");
    setApologyOpen(true);
    setMusicOn(false);
    audioRef.current?.pause();
    stopSynth();
    startApologyAmbience();
  }, [startApologyAmbience, stopSynth]);

  useEffect(() => {
    document.body.classList.toggle("romance-dark", dark);
  }, [dark]);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 54, opacity: 0, filter: "blur(10px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%" }
          }
        );
      });
    });
    return () => ctx.revert();
  }, [entered]);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (Math.random() > 0.55) return;
      const heart = document.createElement("span");
      heart.className = "cursor-heart";
      heart.textContent = Math.random() > 0.5 ? "♥" : "✦";
      heart.style.left = `${event.clientX}px`;
      heart.style.top = `${event.clientY}px`;
      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 900);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    if (!entered) return;
    const timer = window.setTimeout(() => setSurprise(true), 18000);
    return () => window.clearTimeout(timer);
  }, [entered]);

  useEffect(() => {
    if (!snow) return;
    const timer = window.setInterval(() => {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = Math.random() > 0.5 ? "♡" : "✿";
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.color = Math.random() > 0.5 ? "#d83f73" : "#cab7ff";
      petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
      petal.style.animationDuration = `${7 + Math.random() * 5}s`;
      document.body.appendChild(petal);
      window.setTimeout(() => petal.remove(), 12500);
    }, 260);
    return () => window.clearInterval(timer);
  }, [snow]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = playlist[activeSong].file;
    if (musicOn) audio.play().catch(() => startSynth());
  }, [activeSong, musicOn, startSynth]);

  useEffect(() => {
    if (!apologyOpen) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setApologyText(apologyLetter.slice(0, index));
      if (index >= apologyLetter.length) window.clearInterval(timer);
    }, 28);
    return () => window.clearInterval(timer);
  }, [apologyOpen]);

  useEffect(() => stopApologyAmbience, [stopApologyAmbience]);

  const stats = useMemo(
    () => [
      { label: "days in our little story", value: daysTogether },
      { label: "hours I could listen to you", value: "∞" },
      { label: "times I thought about you", value: "too many" },
      { label: "songs that suddenly became yours", value: playlist.length }
    ],
    [daysTogether]
  );

  return (
    <main className="relative min-h-screen overflow-hidden text-ink">
      <ThreeHearts />
      <audio ref={audioRef} loop preload="metadata" onError={() => musicOn && startSynth()} />

      <AnimatePresence>
        {!entered && (
          <motion.section
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#170b16]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03, filter: "blur(12px)" }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,155,190,0.34),transparent_28rem),linear-gradient(135deg,#170b16,#412138,#141032)]" />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="relative z-10 mx-5 max-w-2xl text-center text-white"
            >
              <motion.div
                animate={{ scale: [1, 1.08, 1], rotate: [0, -2, 2, 0] }}
                transition={{ repeat: Infinity, duration: 2.3 }}
                className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-glow backdrop-blur-2xl"
              >
                <span className="font-display text-5xl font-bold tracking-wide">{initials}</span>
              </motion.div>
              <p className="mb-3 text-sm uppercase tracking-[0.45em] text-pink-100/80">1 Month With You</p>
              <h1 className="font-display text-5xl font-bold leading-tight text-glow md:text-7xl">a little world made from my heart</h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/78 md:text-lg">
                Before you scroll, breathe for one second. This is not just a website. It is me trying to hold your hand through pixels.
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setEntered(true);
                  setMusicOn(true);
                  setTimeout(() => toggleMusic(), 120);
                }}
                className="mt-10 rounded-full border border-white/40 bg-white px-8 py-4 text-sm font-bold uppercase tracking-[0.22em] text-rosewine shadow-glow"
              >
                Enter Our Little World
              </motion.button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="fixed right-4 top-4 z-40 flex gap-2">
        <button
          aria-label="Toggle music"
          title="Toggle music"
          onClick={toggleMusic}
          className="glass grid h-11 w-11 place-items-center rounded-full text-rosewine transition hover:scale-105"
        >
          {musicOn ? <Pause className="h-5 w-5" /> : <Music2 className="h-5 w-5" />}
        </button>
        <button
          aria-label="Toggle mood"
          title="Toggle mood"
          onClick={() => setDark((v) => !v)}
          className="glass grid h-11 w-11 place-items-center rounded-full text-rosewine transition hover:scale-105"
        >
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <button
          aria-label="Toggle petals"
          title="Toggle petals"
          onClick={() => setSnow((v) => !v)}
          className="glass grid h-11 w-11 place-items-center rounded-full text-rosewine transition hover:scale-105"
        >
          {snow ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        </button>
      </div>

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 md:px-12">
        <motion.div style={{ y: heroShift }} className="absolute inset-0 -z-0 opacity-80">
          <div className="absolute left-[8%] top-[16%] h-48 w-48 rounded-full bg-pink-300/50 blur-3xl" />
          <div className="absolute bottom-[8%] right-[10%] h-64 w-64 rounded-full bg-lavender/60 blur-3xl" />
        </motion.div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={entered ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1 }}>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.38em] text-rosewine/80">Happy first month, my love</p>
            <h1 className="font-display text-6xl font-bold leading-[0.93] text-glow md:text-8xl">
              You Made My Life <span className="gradient-text animate-shimmer">Beautiful</span>
            </h1>
            <div className="mt-7 min-h-12 max-w-2xl text-xl leading-9 text-ink/75">
              One month down, forever quietly calling our names. You became my favorite thought, my softest place, and the reason my heart smiles before I do.
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#letter" className="rounded-full bg-rosewine px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-glow transition hover:scale-105">
                Read My Heart
              </a>
              <a href="#memories" className="glass rounded-full px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-rosewine transition hover:scale-105">
                See Memories
              </a>
            </div>
          </motion.div>
          <motion.div
            drag
            dragElastic={0.15}
            className="glass relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] p-3"
            initial={{ opacity: 0, rotate: 3, y: 30 }}
            animate={entered ? { opacity: 1, rotate: -1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.25 }}
          >
            <Photo src="/memories/hero.png" alt="Our favorite couple photo" className="rounded-[1.55rem]" />
            <div className="absolute bottom-7 left-7 right-7 rounded-3xl bg-white/55 p-4 backdrop-blur-xl">
              <p className="font-hand text-3xl text-rosewine">my favorite person, my sweetest month</p>
            </div>
          </motion.div>
        </div>
        <a href="#story" aria-label="Scroll down" className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 animate-bounce text-rosewine">
          <ChevronDown className="h-8 w-8" />
        </a>
      </section>

      <section id="story" className="relative px-5 py-24 md:px-12">
        <SectionTitle kicker="our story timeline" title="The Little Moments That Became Us" />
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {story.map((item) => (
            <article key={item.title} data-rise className="group h-96 [perspective:1200px]">
              <div className="relative h-full rounded-[1.6rem] transition duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                <div className="glass absolute inset-0 overflow-hidden rounded-[1.6rem] p-4 [backface-visibility:hidden]">
                  <Photo src={item.image} alt={item.title} className="h-56 rounded-[1.15rem]" />
                  <h3 className="mt-5 font-display text-3xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{item.front}</p>
                </div>
                <div className="glass absolute inset-0 grid place-items-center rounded-[1.6rem] p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <Heart className="mb-4 h-10 w-10 fill-rosewine/20 text-rosewine" />
                  <p className="font-hand text-4xl leading-tight text-rosewine">{item.back}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="memories" className="px-5 py-24 md:px-12">
        <SectionTitle kicker="photo memory gallery" title="Tiny Pieces Of Forever" />
        <div className="mx-auto mt-10 flex max-w-7xl justify-end">
          <button
            onClick={() => setShuffled([...shuffled].sort(() => Math.random() - 0.5))}
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-rosewine transition hover:scale-105"
          >
            <Shuffle className="h-4 w-4" /> Shuffle memories
          </button>
        </div>
        <div className="mx-auto mt-8 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {shuffled.map((item, index) => (
            <motion.button
              key={item.image}
              layout
              data-rise
              onClick={() => setSelectedPhoto(item)}
              className="glass group mb-6 block w-full break-inside-avoid rounded-[1.4rem] p-3 text-left transition hover:-translate-y-2 hover:rotate-1"
            >
              <div className={`${index % 3 === 0 ? "h-96" : index % 3 === 1 ? "h-72" : "h-80"} overflow-hidden rounded-[1.05rem]`}>
                <Photo src={item.image} alt={item.caption} />
              </div>
              <p className="px-2 pb-2 pt-4 font-hand text-3xl text-rosewine">{item.caption}</p>
            </motion.button>
          ))}
        </div>
      </section>

      <section id="letter" className="px-5 py-24 md:px-12">
        <SectionTitle kicker="love letter" title="Read My Heart" />
        <motion.div data-rise className="paper mx-auto mt-12 max-w-4xl rounded-[1.8rem] p-7 shadow-glass md:p-12">
          <p className="mb-6 font-hand text-4xl text-rosewine">My love,</p>
          <p className="font-hand text-3xl leading-[1.35] text-[#3b202d] md:text-4xl">
            I keep trying to explain what this month has meant to me, but every normal sentence feels too small. You arrived like warmth in a room I had gotten used to keeping quiet. Somehow, in only one month, you became the person I want to tell everything to, the person I look for in every good song, and the person whose name makes my day soften.
            <br /><br />
            I love the way you exist. I love your softness, your moods, your little reactions, your care, your laugh, your silence, your chaos, your sweetness. I love that being with you feels playful and serious at the same time. I love that even our imperfect moments make me want to understand you better, not walk away.
            <br /><br />
            Thank you for choosing me in all the tiny ways. Thank you for making my heart feel less alone. If one month can feel this beautiful, I cannot wait for all the days we have not met yet.
          </p>
          <p className="mt-8 font-hand text-4xl text-rosewine">Always yours.</p>
        </motion.div>
      </section>

      <ThingsNeverSaidSection />

      <section className="px-5 py-24 md:px-12">
        <SectionTitle kicker="20 reasons" title="Why I Love You, Softly And Loudly" />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const isOpen = revealed.includes(index);
            return (
              <button
                key={reason}
                data-rise
                onClick={() => setRevealed((items) => (items.includes(index) ? items.filter((v) => v !== index) : [...items, index]))}
                className="glass min-h-44 rounded-[1.2rem] p-5 text-left transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-3xl font-bold text-rosewine">{String(index + 1).padStart(2, "0")}</span>
                  {isOpen ? <Heart className="h-5 w-5 fill-rosewine text-rosewine" /> : <LockKeyhole className="h-5 w-5 text-rosewine" />}
                </div>
                <p className="text-base font-semibold leading-7">{isOpen ? reason : "Tap to reveal a reason"}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-5 py-24 md:px-12">
        <SectionTitle kicker="playground" title="Cute Little Relationship Things" />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="glass rounded-[1.5rem] p-6 lg:col-span-2">
            <h3 className="font-display text-4xl font-bold">Relationship Statistics</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white/35 p-5">
                  <p className="font-display text-5xl font-bold text-rosewine">{stat.value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.18em] text-ink/62">{stat.label}</p>
                </div>
              ))}
            </div>
            <Meter label="Love meter" value={100} />
            <Meter label="How much I miss you today" value={96} />
          </div>
          <div className="glass rounded-[1.5rem] p-6">
            <h3 className="font-display text-4xl font-bold">Random Reason Wheel</h3>
            <motion.button
              whileTap={{ scale: 0.94, rotate: 12 }}
              onClick={() => setWheelReason(reasons[Math.floor(Math.random() * reasons.length)])}
              className="mx-auto mt-7 grid h-48 w-48 place-items-center rounded-full border-[10px] border-pink-200 bg-gradient-to-br from-rosewine via-pink-400 to-lavender p-5 text-center font-bold text-white shadow-glow"
            >
              <RotateCw className="mb-2 h-8 w-8" />
              Spin
            </motion.button>
            <p className="mt-6 text-center font-hand text-3xl leading-tight text-rosewine">{wheelReason}</p>
          </div>
          <div className="glass rounded-[1.5rem] p-6">
            <h3 className="font-display text-4xl font-bold">Mini Quiz</h3>
            <p className="mt-4 text-ink/70">How well do you know us?</p>
            <div className="mt-6 space-y-3">
              {["The way we laugh at random things", "The late night talks", "The cute fights and fixes"].map((answer, index) => (
                <button key={answer} onClick={() => setQuiz(index + 1)} className="w-full rounded-2xl bg-white/40 px-4 py-3 text-left font-semibold transition hover:bg-white/70">
                  {answer}
                </button>
              ))}
            </div>
            {quiz > 0 && <p className="mt-5 font-hand text-3xl text-rosewine">Correct. Trick question. Everything about us is my favorite.</p>}
          </div>
          <div className="glass rounded-[1.5rem] p-6">
            <h3 className="font-display text-4xl font-bold">Press And Hold</h3>
            <button
              onPointerDown={() => setTimeout(() => setHeld(true), 900)}
              onPointerUp={() => held || setHeld(false)}
              className="mt-6 grid h-48 w-full place-items-center rounded-[1.25rem] bg-rosewine text-white shadow-glow"
            >
              <Gift className="h-12 w-12" />
            </button>
            {held && <p className="mt-5 font-hand text-3xl text-rosewine">Surprise: I am proud of you, I adore you, and I am so lucky I get to love you.</p>}
          </div>
          <div className="glass rounded-[1.5rem] p-6 lg:col-span-1">
            <h3 className="font-display text-4xl font-bold">Confession Popup</h3>
            <button onClick={() => setSurprise(true)} className="mt-7 rounded-full bg-rosewine px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white">
              Open a confession
            </button>
            <p className="mt-5 text-sm leading-6 text-ink/65">Tiny secret: there are hearts following your cursor because my heart is also doing that.</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-12">
        <SectionTitle kicker="music" title="Songs That Started Sounding Like You" />
        <div className="glass mx-auto mt-12 grid max-w-5xl gap-8 rounded-[1.8rem] p-7 md:grid-cols-[260px_1fr] md:p-10">
          <div className="grid place-items-center">
            <div className={`vinyl h-56 w-56 rounded-full shadow-glow ${musicOn ? "animate-spin" : ""}`} style={{ animationDuration: "4s" }} />
          </div>
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-rosewine/80">now playing</p>
                <h3 className="mt-2 font-display text-4xl font-bold">{playlist[activeSong].title}</h3>
              </div>
              <button onClick={toggleMusic} className="grid h-14 w-14 place-items-center rounded-full bg-rosewine text-white shadow-glow">
                {musicOn ? <Pause /> : <Play />}
              </button>
            </div>
            <div className="mt-8 space-y-3">
              {playlist.map((song, index) => (
                <button key={song.title} onClick={() => setActiveSong(index)} className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${activeSong === index ? "bg-rosewine text-white" : "bg-white/38"}`}>
                  <span className="font-semibold">{song.title}</span>
                  <span className="text-sm opacity-75">{song.mood}</span>
                </button>
              ))}
            </div>
            <div className="mt-8 flex h-16 items-end gap-2">
              {Array.from({ length: 30 }, (_, i) => (
                <span key={i} className="w-full rounded-full bg-rosewine/70" style={{ height: `${20 + ((i * 17) % 42)}px`, animation: musicOn ? `floaty ${1.2 + (i % 5) * 0.18}s ease-in-out infinite` : undefined }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-24 md:px-12">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_50%_15%,rgba(255,255,255,0.38),transparent_12rem),linear-gradient(180deg,rgba(32,23,68,0.05),rgba(32,23,68,0.18))]" />
        {Array.from({ length: 46 }, (_, i) => <span key={i} className="star" style={{ left: `${(i * 23) % 100}%`, top: `${(i * 37) % 100}%` }} />)}
        <SectionTitle kicker="next chapter" title="Counting Down To More Us" />
        <div className="relative z-10 mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="glass rounded-[1.5rem] p-6">
            <Moon className="mb-5 h-12 w-12 text-rosewine" />
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(countdown).map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white/35 p-4 text-center">
                  <p className="font-display text-5xl font-bold text-rosewine">{value}</p>
                  <p className="text-xs uppercase tracking-[0.18em]">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 font-hand text-3xl text-rosewine">Until the next tiny anniversary we get to make a big deal about.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {future.map((item) => (
              <div key={item} data-rise className="glass rounded-[1.2rem] p-5">
                <Stars className="mb-4 h-6 w-6 text-rosewine" />
                <p className="font-semibold leading-7">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InteractiveNightSkySection />

      <RainConfessionScene />

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 text-center md:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,127,170,0.35),transparent_26rem)]" />
        <div className="relative z-10 mx-auto max-w-5xl">
          <Heart className="mx-auto mb-8 h-20 w-20 animate-heartbeat fill-rosewine text-rosewine" />
          <h2 className="font-display text-5xl font-bold leading-tight text-glow md:text-8xl">
            No matter what happens, meeting you was one of the most beautiful things that ever happened to me.
          </h2>
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
            {finalePhotos.map((photo, i) => (
              <motion.div key={photo} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.18 }} className="glass aspect-[3/4] overflow-hidden rounded-[1.2rem] p-2">
                <Photo src={photo} alt="A final memory" className="rounded-xl" />
              </motion.div>
            ))}
          </div>
          <p className="mt-12 font-display text-7xl font-bold gradient-text animate-shimmer md:text-9xl">I Love You</p>
          <p className="mt-5 text-xl font-bold uppercase tracking-[0.3em] text-rosewine">Happy 1 Month Anniversary</p>
        </div>
      </section>

      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0d0710] px-5 py-28 text-white md:px-12">
        <motion.div
          className="absolute inset-0"
          animate={apologyOpen ? { opacity: 1 } : { opacity: 0.62 }}
          transition={{ duration: 2.4 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,178,134,0.26),transparent_18rem),radial-gradient(circle_at_18%_78%,rgba(219,65,112,0.22),transparent_22rem),linear-gradient(180deg,#180d19_0%,#070409_72%)]" />
          <div className="absolute inset-0 bg-black/25" />
        </motion.div>

        {apologyOpen &&
          Array.from({ length: 34 }, (_, i) => (
            <motion.span
              key={i}
              className="pointer-events-none absolute text-pink-100/50"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: [0, 0.8, 0], y: [-10, -160], x: [0, i % 2 === 0 ? 26 : -26] }}
              transition={{ duration: 5 + (i % 7), repeat: Infinity, delay: i * 0.18 }}
              style={{ left: `${(i * 29) % 100}%`, bottom: `${(i * 17) % 72}%` }}
            >
              {i % 3 === 0 ? "♡" : "✦"}
            </motion.span>
          ))}

        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <motion.p
            data-rise
            className="mb-4 text-sm font-bold uppercase tracking-[0.42em] text-pink-200/80"
            animate={apologyOpen ? { opacity: 0.72 } : { opacity: 1 }}
          >
            A Letter From Sayan
          </motion.p>
          <motion.h2
            data-rise
            className="font-display text-5xl font-bold leading-tight text-[rgba(255,247,241,0.96)] text-glow md:text-8xl"
          >
            Sorry From Sayan <span className="text-rose-300">❤️</span>
          </motion.h2>
          <motion.p data-rise className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/68 md:text-lg">
            There are some things I cannot dress up with pretty words. I can only say them gently, honestly, and from the part of me that still cares.
          </motion.p>

          {!apologyOpen && (
            <motion.button
              data-rise
              whileHover={{ scale: 1.035, boxShadow: "0 0 48px rgba(255, 154, 188, 0.55)" }}
              whileTap={{ scale: 0.97 }}
              onClick={openApologyLetter}
              className="mt-12 rounded-full border border-pink-100/35 bg-white px-7 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-rosewine shadow-glow md:px-9"
            >
              Click if you still have a little love left for me.
            </motion.button>
          )}

          <AnimatePresence>
            {apologyOpen && (
              <motion.div
                initial={{ opacity: 0, y: 42, rotateX: -18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="mx-auto mt-12 max-w-4xl origin-top rounded-[1.8rem] border border-pink-100/20 bg-[rgba(34,16,25,0.72)] p-6 text-left shadow-[0_0_80px_rgba(216,63,115,0.26)] backdrop-blur-2xl md:p-10"
              >
                <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
                  <p className="font-hand text-4xl text-pink-100">I need you to know this...</p>
                  <Heart className="h-7 w-7 animate-heartbeat fill-rose-300 text-rose-300" />
                </div>
                <p className="whitespace-pre-line font-hand text-3xl leading-[1.32] text-[#fff2ef] md:text-4xl">
                  {apologyText}
                  {apologyText.length < apologyLetter.length && <span className="ml-1 animate-pulse text-rose-200">|</span>}
                </p>

                {apologyText.length >= apologyLetter.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4 }}
                    className="mt-12 text-center"
                  >
                    <Heart className="mx-auto h-20 w-20 animate-heartbeat fill-rose-300 text-rose-200 drop-shadow-[0_0_34px_rgba(255,166,196,0.85)]" />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1.4, delay: 0.35 }}
                      className="glass mx-auto mt-8 aspect-[4/5] max-w-sm overflow-hidden rounded-[1.5rem] p-3"
                    >
                      <Photo src="/memories/hero.png" alt="Our favorite photo together" className="rounded-[1.1rem]" />
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.3, delay: 0.7 }}
                      className="mx-auto mt-8 max-w-2xl font-display text-4xl font-bold leading-tight text-pink-100 md:text-6xl"
                    >
                      I still love you. I think a part of me always will.
                    </motion.p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-5 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPhoto(null)}>
            <div className="lightbox-enter glass max-h-[86vh] w-full max-w-4xl overflow-hidden rounded-[1.6rem] p-4" onClick={(event) => event.stopPropagation()}>
              <button aria-label="Close image" onClick={() => setSelectedPhoto(null)} className="mb-3 ml-auto grid h-10 w-10 place-items-center rounded-full bg-white/70 text-rosewine">
                <X className="h-5 w-5" />
              </button>
              <div className="max-h-[68vh] overflow-hidden rounded-[1.1rem]">
                <Photo src={selectedPhoto.image} alt={selectedPhoto.caption} />
              </div>
              <p className="mt-4 text-center font-hand text-4xl text-rosewine">{selectedPhoto.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {surprise && (
          <motion.div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
            <div className="glass rounded-[1.3rem] p-5">
              <div className="flex items-start gap-4">
                <Volume2 className="mt-1 h-6 w-6 text-rosewine" />
                <div>
                  <p className="font-bold text-rosewine">Thank you for existing.</p>
                  <p className="mt-1 text-sm leading-6 text-ink/70">I hope this makes you feel even a small piece of how loved you are.</p>
                </div>
                <button aria-label="Close surprise" onClick={() => setSurprise(false)} className="ml-auto text-rosewine">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div data-rise className="relative z-10 mx-auto max-w-4xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.36em] text-rosewine/78">{kicker}</p>
      <h2 className="font-display text-5xl font-bold leading-tight text-glow md:text-7xl">{title}</h2>
    </div>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="mt-6">
      <div className="mb-2 flex items-center justify-between text-sm font-bold">
        <span>{label}</span>
        <span className="text-rosewine">{value}%</span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-white/42">
        <motion.div initial={{ width: 0 }} whileInView={{ width: `${value}%` }} transition={{ duration: 1.2, ease: "easeOut" }} className="h-full rounded-full bg-gradient-to-r from-rosewine via-pink-400 to-lavender" />
      </div>
    </div>
  );
}
