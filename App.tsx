import React, { useEffect, useRef, useState } from "react";
import { PhoneMissed, Filter, Mic, TerminalSquare, Globe, Target, CalendarClock, RefreshCcw, ArrowRight, Workflow, CheckCircle2, X, ZoomIn, Play } from "lucide-react";
import leadCaptureImg from "container:///mnt/data/src/assets/c3b284e067e8bc9e-img-u7531840155757141739-3.png";
import smsConsentImg from "container:///mnt/data/src/assets/5c25d1ccd8d2ffea-img-u7531840155757141739-1.png";
import verifiedLocalImg from "container:///mnt/data/src/assets/242d16799d43f3e0-maya_verified_cropped_blurred.png";
import zaaPipelineImg from "container:///mnt/data/src/assets/da2627cde77a0942-img-u7531845386663126834-4.png";
import zaaSmsImg from "container:///mnt/data/src/assets/64fc8e56fcb1c7e4-img-u7531845386663126834-2.png";
import zaaWaitImg from "container:///mnt/data/src/assets/d7b2fe4fbc695602-img-u7531845386663126834-3.png";
import zaaBranchingImg from "container:///mnt/data/src/assets/161c7af850886afb-img-u7531845386663126834-5.png";
import zaaMaterialImg from "container:///mnt/data/src/assets/75eb2ef547bd3445-img-u7531845386663126834-6.png";
import zaaRanImg from "container:///mnt/data/src/assets/c81e934c7a6254a9-img-u7531845386663126834-1.png";
import mayaVideoUrl from "container:///mnt/data/src/assets/84ae6b6633c20a90-Maya_Training_60s.mp4";
import workflowsVideoUrl from "container:///mnt/data/src/assets/32f16170eb4035a0-Workflows_Recording.mp4";
import leadRecoveryWorkflowsVideoUrl from "container:///mnt/data/src/assets/850ed80a0f4f036d-Lead_Recovery_Workflows.mp4";

const skills = ["Tracking", "Compliance", "Automation", "AI Voice", "Analytics", "Funnels", "Work Orders"];

const echoLabsProjects = [
  {
    n: "01",
    icon: PhoneMissed,
    color: "#42A8E0",
    title: "Automations",
    summary: "Systems that respond when people cannot — and keep every opportunity moving.",
    points: ["Missed-call text-back", "Lead recovery", "Onboarding automations", "Follow-up systems"],
    detail: "Designed to close the gap between first contact and first conversation, without adding manual work to a busy day.",
  },
  {
    n: "02",
    icon: Filter,
    color: "#2EBFA5",
    title: "Funnels",
    summary: "Focused paths that turn attention into a clear next step.",
    points: ["Bento landing pages", "Conversion-focused funnel builds", "Website to booking flow"],
    detail: "Every page has one job: make it obvious what to do next, then make that step easy to complete.",
  },
  {
    n: "03",
    icon: Mic,
    color: "#A8D46F",
    title: "Maya AI",
    summary: "A 24/7 voice receptionist for the front of the business.",
    points: ["Answers calls", "Books appointments", "Resolves complaints", "Handles after-hours"],
    detail: "Maya keeps the customer-facing line covered around the clock, so no call has to mean a missed booking.",
  },
  {
    n: "06",
    icon: Target,
    color: "#A8D46F",
    title: "Meta Ads Setup",
    summary: "Measurement built in from the first pixel, not patched in later.",
    points: ["Pixel / CAPI setup", "iOS14+ fix", "Zero-Code Native Conversion Loop", "4-screen Instant Form", "Lead tracking"],
    detail: "A setup focused on signal quality — so advertising decisions can be made from tracked outcomes, not guesses.",
  },
  {
    n: "07",
    icon: CalendarClock,
    color: "#42A8E0",
    title: "Social Media Activity",
    summary: "A repeatable publishing system, not a one-off content burst.",
    points: ["Buffer / Later scheduling", "Canva system", "Cohesive branding", "Consistent posting"],
    detail: "Design, scheduling, and brand standards working together so presence stays consistent week after week.",
  },
  {
    n: "08",
    icon: RefreshCcw,
    color: "#2EBFA5",
    title: "Lead Recovery & Booking System",
    summary: "System thinking behind recovering missed opportunities and converting to bookings.",
    points: ["Recover missed opportunities", "Re-engage stalled leads", "Convert interest into bookings"],
    detail: "A structured second chance for leads that would otherwise go quiet — with timing, context, and follow-through.",
  },
];

const zamtechProjects = [
  {
    n: "04",
    icon: TerminalSquare,
    color: "#42A8E0",
    title: "ZAA — Zamtech AI Assistant",
    summary: "Boss’s Assistant · Internal Operations AI · Command Interpreter",
    points: ["NOT a receptionist", "No small talk", "No customer-service personality", "Short, efficient, military-dispatch style"],
    detail: "Built for the people running the work — owner, technician, dispatcher, and office staff — NOT the customer.",
    special: true,
  },
  {
    n: "05",
    icon: Globe,
    color: "#2EBFA5",
    title: "ZamTech Website / Services Funnel Build",
    summary: "A website and services funnel built to scale.",
    points: ["Website + services funnel", "Website chatbot widget for lead capture", "Created scalable snapshot reusable template"],
    detail: "Website → Chatbot Widget → Service Inquiry → Booking / Work Order.",
  },
];

const commands = ["WO NOTE", "WO MATERIAL", "WO LABOR", "WO ESTIMATE", "WO ESTIMATE CREATE", "WO BID CREATE", "WO BID READY", "WO BID SENT", "WO APPROVED", "WO PAID", "WO COMPLETE"];
const pipeline = ["New Job", "In Progress", "Estimate Sent", "Paid", "Completed"];
const trades = ["HVAC", "Plumbing", "Electrical", "Roofing", "Appliance repair", "Property maintenance"];

function VideoPlayer({ src, label, loop = false }: { src: string; label: string; loop?: boolean }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div className="relative">
      <video
        ref={videoRef}
        className="block w-full h-auto bg-black"
        controls
        preload="metadata"
        playsInline
        loop={loop}
        src={src}
        aria-label={label}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={() => { void videoRef.current?.play(); }}
            aria-label={`Play ${label}`}
            className="pointer-events-auto rounded-full bg-black/45 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white shadow-lg">
              <Play size={32} className="ml-1 fill-black text-black" aria-hidden="true" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ p }: { p: (typeof echoLabsProjects[number] & { special?: boolean }) | (typeof zamtechProjects[number] & { special?: boolean }) }) {
  const Icon = p.icon;
  const isZaa = (p as { special?: boolean }).special;
  return (
    <article className={`group rounded-[22px] border border-[var(--line)] bg-white overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(22,47,78,0.06)] text-[#2B2B2B] ${isZaa ? "sm:col-span-2 lg:col-span-2 border-[#162F4E]" : ""}`}>
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <span className="w-11 h-11 rounded-xl grid place-items-center shrink-0" style={{ backgroundColor: `${p.color}1f`, color: p.color }}><Icon size={22} strokeWidth={2.1} /></span>
          <span className="font-display font-bold text-[#333333] text-2xl leading-none">{p.n}</span>
        </div>
        <h3 className="font-display text-[22px] leading-tight font-bold mt-5 [overflow-wrap:anywhere] text-[#2B2B2B]">{p.title}</h3>
        <p className="text-sm leading-relaxed text-[#2B2B2B] mt-2">{p.summary}</p>
        <ul className="mt-4 space-y-2">
          {p.points.map((point) => <li key={point} className="flex gap-2 text-sm font-semibold leading-snug"><CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[#2EBFA5]" /><span className="[overflow-wrap:anywhere]">{point}</span></li>)}
        </ul>
        <p className="text-sm leading-relaxed text-[#2B2B2B] mt-4 border-t border-[var(--line)] pt-4">{p.detail}</p>
        {isZaa && (
          <div className="mt-5 rounded-xl bg-[#162F4E] text-white p-4">
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#A8D46F]">SPEAKER RULE</p>
            <p className="text-sm leading-relaxed mt-2">When caller says <strong>“client name John Doe”</strong>, John Doe becomes the <strong>CLIENT / CONTACT</strong>, not the speaker.</p>
          </div>
        )}
      </div>
      <div className="h-1" style={{ backgroundColor: p.color }} />
    </article>
  );
}

export default function App() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [zaaLightbox, setZaaLightbox] = useState<number | null>(null);
  const mayaProofs = [
    {
      img: leadCaptureImg,
      alt: "Lead Capture Form showing full name, email, phone and consent fields",
      title: "Lead Capture Form",
      desc: "Full name, email, phone + consent. Every call turns into a lead.",
    },
    {
      img: smsConsentImg,
      alt: "SMS consent tracked in the contact record",
      title: "SMS Consent — Tracked Right",
      desc: "Consent is tracked in the contact record. Verbal - IVR. Clean and compliant.",
    },
    {
      img: verifiedLocalImg,
      alt: "A2P verified local number for Maya, with the phone number blurred for privacy",
      title: "A2P Verified Local Number",
      desc: "Maya's number — verified, ready to call + text. Number blurred for privacy.",
    },
  ];
  const zaaProofs = [
    {
      img: zaaPipelineImg,
      alt: "Zamtech Jobs Pipeline showing appointment, estimate, approved, in progress, completed, invoiced, paid and thank you stages",
      title: "Zamtech Jobs Pipeline",
      desc: "Appts → Estimate → Approved → In Progress → Completed → Invoiced → Paid → Thank You. The whole job, tracked.",
    },
    {
      img: zaaSmsImg,
      alt: "SMS Command Interpreter workflow saving an incoming SMS, checking for the WO keyword, and routing the work order",
      title: "SMS Command Interpreter",
      desc: "Save incoming SMS → Check for 'WO' keyword → Route the work order. Text in, job moves.",
    },
    {
      img: zaaWaitImg,
      alt: "Workflow waiting for the WO keyword before taking action",
      title: "Wait for the WO Keyword",
      desc: "ZAA waits for your text, then acts. No babysitting.",
    },
    {
      img: zaaBranchingImg,
      alt: "Smart branching workflow routing when the last command contains WO and stopping cleanly when it does not",
      title: "Smart Branching",
      desc: "If Last Command contains 'WO', ZAA routes it. If not, it stops clean.",
    },
    {
      img: zaaMaterialImg,
      alt: "Workflow logic for WO MATERIAL or WO LABOR updates",
      title: "MATERIAL or LABOR Logic",
      desc: "Reply 'WO MATERIAL' or 'WO LABOR' and ZAA updates the right stage.",
    },
    {
      img: zaaRanImg,
      alt: "Execution logs showing an SMS executed, stages updated, and workflow finished",
      title: "It Actually Ran",
      desc: "Execution Logs: SMS executed, stages updated, workflow finished. Real proof it works.",
    },
  ];
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);
  useEffect(() => {
    if (zaaLightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZaaLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zaaLightbox]);
  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      {/* HEADER / HERO */}
      <header className="bg-[#162F4E] text-white overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: "radial-gradient(circle at 88% 12%, rgba(66,168,224,.28) 0, transparent 30%), radial-gradient(circle at 8% 82%, rgba(46,191,165,.18) 0, transparent 28%)" }} />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between py-5 sm:py-6 border-b border-white/15">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 shrink-0 rounded-lg bg-[#42A8E0] grid place-items-center font-display font-bold text-[#162F4E] text-lg">E</span>
              <span className="font-display font-bold tracking-[0.14em] text-[15px] sm:text-lg leading-none [overflow-wrap:anywhere]">ECHOLABS MARKETING</span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-white/70 uppercase">Portfolio · 2026</span>
          </div>

          <div className="py-12 sm:py-16 lg:py-20 max-w-4xl">
            <p className="inline-flex items-center gap-2 text-[#A8D46F] text-[11px] sm:text-xs font-extrabold tracking-[0.24em] uppercase"><span className="w-8 h-px bg-[#A8D46F] inline-block" /> Project EchoLabs Marketing Startup</p>
            <h1 className="font-display font-bold leading-[0.98] tracking-[-0.04em] mt-5 text-[clamp(2.35rem,7vw,5rem)] [overflow-wrap:anywhere]">Kyra Lear Portfolio - Project EchoLabs Marketing Startup</h1>
            <p className="mt-6 text-base sm:text-xl lg:text-2xl leading-relaxed text-white/80 max-w-3xl [overflow-wrap:anywhere]">From strategy to measurable results, we build the infrastructure that converts advertising into bookings.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Strategy", "Systems", "Measurement"].map((t) => <span key={t} className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-bold tracking-wide">{t}</span>)}
            </div>
          </div>

          <nav aria-label="Portfolio sections" className="flex flex-wrap gap-2 sm:gap-3 pb-7">
            <a href="#projects" className="rounded-full bg-white text-[#162F4E] px-4 py-2 text-xs font-extrabold">Selected Projects</a>
            <a href="#zaa" className="rounded-full border border-white/25 px-4 py-2 text-xs font-extrabold">ZAA System</a>
            <a href="#skills" className="rounded-full border border-white/25 px-4 py-2 text-xs font-extrabold">Skills</a>
          </nav>
        </div>
        <div className="h-1.5 flex"><span className="flex-1 bg-[#42A8E0]" /><span className="flex-1 bg-[#2EBFA5]" /><span className="flex-1 bg-[#A8D46F]" /></div>
      </header>

      <main>
        {/* WHAT I ACTUALLY DO — SECTION 3 */}
        <section id="what-i-actually-do-3" aria-labelledby="what-i-actually-do-3-heading" className="bg-[#162F4E] text-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#5EEAD4]">WHAT I ACTUALLY DO</p>
            <h2 id="what-i-actually-do-3-heading" className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-[-0.03em] mt-3 text-white [overflow-wrap:anywhere]">AI Systems &amp; Automation Builder</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">I design, build, and test practical AI-assisted systems that help businesses simplify operations, improve communication, and reduce repetitive work.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">My projects combine AI platforms, automation tools, CRM systems, and business workflows to create solutions for real-world business needs.</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight text-white mt-10 [overflow-wrap:anywhere]">My work includes:</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <h4 className="font-display text-xl font-bold leading-tight text-[#5EEAD4] [overflow-wrap:anywhere]">AI Business Systems</h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Designing AI-assisted workflows for customer communication, lead management, onboarding, and business operations.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <h4 className="font-display text-xl font-bold leading-tight text-[#5EEAD4] [overflow-wrap:anywhere]">Automation &amp; CRM</h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Building workflows, triggers, pipelines, and integrations that reduce manual tasks and keep business processes organized.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <h4 className="font-display text-xl font-bold leading-tight text-[#5EEAD4] [overflow-wrap:anywhere]">AI Voice &amp; Chat Solutions</h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Developing specialized voice and chat agents that support business communication and operational tasks.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <h4 className="font-display text-xl font-bold leading-tight text-[#5EEAD4] [overflow-wrap:anywhere]">Marketing Systems</h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Creating structured marketing workflows, content systems, lead qualification processes, and client acquisition operations.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <h4 className="font-display text-xl font-bold leading-tight text-[#5EEAD4] [overflow-wrap:anywhere]">Process Design &amp; Documentation</h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Mapping business processes, developing SOPs, testing workflows, and documenting systems for consistent execution.</p>
              </article>
            </div>
            <p className="mt-10 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">I take a hands-on, project-based approach: researching tools, learning their capabilities, building practical solutions, testing how they work, and refining them through real-world application.</p>
            <p className="mt-3 text-base sm:text-lg font-extrabold leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">My portfolio demonstrates the projects I&apos;ve developed, the problems they address, and the systems and tools used to bring them together.</p>
          </div>
        </section>

        {/* MY STORY — SECTION 4 */}
        <section id="my-story" aria-labelledby="my-story-heading" className="bg-[#162F4E] text-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#5EEAD4]">MY STORY</p>
            <h2 id="my-story-heading" className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-[-0.03em] mt-3 text-[#5EEAD4] [overflow-wrap:anywhere]">My Story</h2>
            <p className="mt-4 text-base sm:text-lg font-extrabold leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">From hands-on production to building intelligent systems.</p>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">My journey into technology didn&apos;t start with code. It started with people, production, and a curiosity for understanding how things work.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">I spent years in customer service, where I learned the importance of listening, understanding problems, and helping people find solutions. Later, I moved into the printing and production industry, working with digital printing equipment, automated presses, and garment fulfillment.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">Production gave me a different perspective. I learned to appreciate how individual steps, equipment, timing, and quality control all come together to produce a finished result. I enjoyed the hands-on problem-solving: figuring things out, troubleshooting issues, improving processes, and seeing the final product come to life.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">Eventually, that same curiosity led me into AI, automation, and business systems.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">I discovered an entirely new way to apply the things I already enjoyed: understanding how a process works, identifying what could be improved, and connecting the right tools to make it happen.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">That exploration became EchoLabs Marketing, where I began developing AI-assisted marketing systems, CRM workflows, automations, and customer communication solutions. Through projects like Zamtech and ZAA, I also explored how AI voice agents could support independent business owners with everyday operational tasks.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">I&apos;m largely self-taught in this field, learning through research, experimentation, and hands-on projects. I use AI as a development partner, but I believe in understanding what I&apos;m building, testing how it works, and knowing why each piece belongs in the system.</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">Looking back, the transition makes sense. Customer service taught me to understand people. Production taught me to understand processes. AI and automation brought those interests together.</p>
            <p className="mt-3 text-base sm:text-lg font-extrabold leading-relaxed text-white max-w-3xl [overflow-wrap:anywhere]">I&apos;m still learning, still experimenting, and still building. That&apos;s what I enjoy most: taking an idea, figuring out how to make it work, and turning it into something useful.</p>
          </div>
        </section>

        {/* FIRST BUILDS DIVIDER NOTE */}
        <section aria-label="My first builds learning GoHighLevel" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6 text-center shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight text-[#2B2B2B] [overflow-wrap:anywhere]">My 1st Builds — Learning GoHighLevel</h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#2B2B2B] [overflow-wrap:anywhere]">These are my first builds while learning GHL — built by hand, tested, and improved as I learn.</p>
          </div>
        </section>

        {/* GROUP 1 — ECHOLABS */}
        <section aria-labelledby="visit-echolabs-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#42A8E0]">GROUP 1 · ECHOLABS</p>
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#42A8E0] mt-4">VISIT ECHOLABS</p>
            <h2 id="visit-echolabs-heading" className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] mt-2 text-[#2B2B2B]">Visit EchoLabs</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <a href="https://echolabsmarketing.com/home" target="_blank" rel="noopener" className="group rounded-2xl border border-[var(--line)] bg-white p-5 flex items-center justify-between gap-4 text-[#2B2B2B] hover:border-[#42A8E0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42A8E0]">
                <span>
                  <span className="block font-display text-lg sm:text-xl font-bold leading-tight [overflow-wrap:anywhere]">EchoLabs Website</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#2B2B2B]">echolabsmarketing.com/home</span>
                </span>
                <ArrowRight size={20} className="shrink-0 text-[#42A8E0] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="https://echolabsmarketing.com/now" target="_blank" rel="noopener" className="group rounded-2xl border border-[var(--line)] bg-white p-5 flex items-center justify-between gap-4 text-[#2B2B2B] hover:border-[#2EBFA5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EBFA5]">
                <span>
                  <span className="block font-display text-lg sm:text-xl font-bold leading-tight [overflow-wrap:anywhere]">EchoLabs Services Funnel</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#2B2B2B]">echolabsmarketing.com/now</span>
                </span>
                <ArrowRight size={20} className="shrink-0 text-[#2EBFA5] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#2B2B2B] [overflow-wrap:anywhere]">
              <a href="https://www.facebook.com/profile.php?id=61595004720954" target="_blank" rel="noopener" className="font-extrabold text-[#2EBFA5] underline decoration-2 underline-offset-4 hover:text-[#162F4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EBFA5] rounded-sm">EchoLabs on Facebook</a>
            </p>
          </div>
        </section>

        {/* MAYA — ECHOLABS */}
        <section id="maya" aria-labelledby="maya-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl grid place-items-center shrink-0 bg-[#2EBFA5]/[.12] text-[#2EBFA5]"><Mic size={22} strokeWidth={2.1} /></span>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#2EBFA5]">ECHOLABS · VOICE AI</p>
            </div>
            <h2 id="maya-heading" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.05] mt-4 text-[#2EBFA5] [overflow-wrap:anywhere]">MAYA — The 24/7 Receptionist Voice AI</h2>
            <p className="mt-3 text-base sm:text-lg font-extrabold leading-relaxed text-[#2EBFA5] [overflow-wrap:anywhere]">Lead Recovery — Top Tier Service | Custom Voice AI Receptionist, 24/7, with an approved phone number</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#2B2B2B] max-w-3xl [overflow-wrap:anywhere]">Never miss a call again. Maya answers, captures the lead, and follows up — even when you&apos;re on the job.</p>
            <div className="mt-7 overflow-hidden rounded-2xl bg-[#162F4E] shadow-[0_10px_30px_rgba(22,47,78,0.18)]">
              <div className="px-5 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white [overflow-wrap:anywhere]">Watch Maya in Action</h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#E2E8F0] [overflow-wrap:anywhere]">Maya Training — how she&apos;s built to answer, book, and follow up. 60 sec walkthrough.</p>
              </div>
              <VideoPlayer src={mayaVideoUrl} label="Maya Training — how Maya is built to answer, book, and follow up" />
            </div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
              {mayaProofs.map((proof, i) => (
                <figure key={proof.title} className="rounded-2xl border border-[var(--line)] bg-[#162F4E] overflow-hidden flex flex-col h-full">
                  <button type="button" onClick={() => setLightbox(i)} aria-label={`Enlarge ${proof.title} image`} className="group block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2EBFA5]">
                    <span className="flex h-[240px] sm:h-[280px] lg:h-[300px] items-center justify-center bg-white p-3">
                      <img src={proof.img} alt={proof.alt} className="max-h-full max-w-full h-auto w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]" />
                    </span>
                    <span className="flex items-center justify-center gap-1.5 border-t border-[var(--line)] bg-white px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#2EBFA5]">
                      <ZoomIn size={14} aria-hidden="true" /> Click to enlarge
                    </span>
                  </button>
                  <figcaption className="p-5 flex flex-col flex-1 bg-[#162F4E]">
                    <span className="block font-display text-xl font-bold leading-tight text-white [overflow-wrap:anywhere]">{proof.title}</span>
                    <span className="mt-2 block text-sm sm:text-base leading-relaxed text-[#F1F5F9] [overflow-wrap:anywhere]">{proof.desc}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* GHL WORKFLOWS — THE BACKEND */}
        <section id="ghl-workflows" aria-labelledby="ghl-workflows-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="rounded-[22px] border border-[var(--line)] bg-[#162F4E] p-5 sm:p-8 lg:p-10 shadow-[0_10px_30px_rgba(22,47,78,0.18)]">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#A8D46F]">GHL · WORKFLOWS</p>
            <h2 id="ghl-workflows-heading" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.05] mt-4 text-white [overflow-wrap:anywhere]">GHL Workflows — The Backend</h2>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#E2E8F0] max-w-3xl [overflow-wrap:anywhere]">Overall look at the workflows. This is the engine behind Maya + ZAA.</p>
            <div className="mt-7 overflow-hidden rounded-2xl bg-black shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
              <VideoPlayer src={workflowsVideoUrl} label="GHL Workflows — overall look at the workflows list" loop />
            </div>
            <div className="mt-7 overflow-hidden rounded-2xl bg-black shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
              <VideoPlayer src={leadRecoveryWorkflowsVideoUrl} label="Lead Recovery Workflows — Lead Recovery Booking System" loop />
              <div className="px-5 pt-5 pb-5 sm:px-6 sm:pt-6 sm:pb-6">
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white [overflow-wrap:anywhere]">Lead Recovery <span className="text-[#2EBFA5]">Booking System</span></h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#E2E8F0] [overflow-wrap:anywhere]">D1 - Internal Delivery Tracking, D2 - Client Launch &amp; Updates, D3 - Bi-Weekly Performance Update</p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#CBD5E1] [overflow-wrap:anywhere]">Lead Recovery Form Completion Follow-Up, Payment Confirmation, Submission Follow-Up, Missed Call Text-Back</p>
              </div>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white mt-6 [overflow-wrap:anywhere]">Workflows <span className="text-[#2EBFA5]">List</span></h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F1F5F9] [overflow-wrap:anywhere]">Maya - AI Voice Agent 24/7: Appointment Booking, Call Support, Billing, Info Request, Lead Qualification — all Published. Plus ZAMTECH workflows.</p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#E2E8F0] [overflow-wrap:anywhere]">EchoLabs Funnel Services, EchoLabs Website, Lead Recovery Booking System</p>
          </div>
        </section>

        {/* ECHOLABS PROJECTS */}
        <section id="projects" aria-labelledby="echolabs-projects-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7 sm:mb-9">
            <div><p className="text-xs font-extrabold tracking-[0.22em] text-[#42A8E0]">GROUP 1 · ECHOLABS · SELECTED WORK</p><h2 id="echolabs-projects-heading" className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-2">EchoLabs Projects</h2></div>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-relaxed">EchoLabs builds — from first click to completed work order.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {echoLabsProjects.map((p) => <ProjectCard key={p.title} p={p} />)}
          </div>
        </section>

        {/* GROUP 2 — ZAMTECH */}
        <section aria-labelledby="visit-zamtech-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#42A8E0]">GROUP 2 · ZAMTECH</p>
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#42A8E0] mt-4">VISIT ZAMTECH</p>
            <h2 id="visit-zamtech-heading" className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] mt-2 text-[#2B2B2B]">Visit Zamtech</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <a href="https://zamtechservices.com/" target="_blank" rel="noopener" className="group rounded-2xl border border-[var(--line)] bg-white p-5 flex items-center justify-between gap-4 text-[#2B2B2B] hover:border-[#42A8E0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42A8E0]">
                <span>
                  <span className="block font-display text-lg sm:text-xl font-bold leading-tight [overflow-wrap:anywhere]">Zamtech Website</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#2B2B2B] [overflow-wrap:anywhere]">zamtechservices.com/</span>
                </span>
                <ArrowRight size={20} className="shrink-0 text-[#42A8E0] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="https://sites.leadconnectorhq.com/preview/nxx3cOUooF3ndhFxW5v7?notrack=true" target="_blank" rel="noopener" className="group rounded-2xl border border-[var(--line)] bg-white p-5 flex items-center justify-between gap-4 text-[#2B2B2B] hover:border-[#2EBFA5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EBFA5]">
                <span>
                  <span className="block font-display text-lg sm:text-xl font-bold leading-tight [overflow-wrap:anywhere]">Zamtech Services Funnel</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#2B2B2B] [overflow-wrap:anywhere]">sites.leadconnectorhq.com/preview/nxx3cOUooF3ndhFxW5v7?notrack=true</span>
                </span>
                <ArrowRight size={20} className="shrink-0 text-[#2EBFA5] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--mist)] p-5 sm:p-6">
              <p className="font-display text-lg sm:text-xl font-bold leading-tight text-[#2B2B2B] [overflow-wrap:anywhere]">Pro Bono Project — Built for my brother</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#2B2B2B] [overflow-wrap:anywhere]">I built a lot for Zamtech: website, funnel, chatbot on website, and ZAA Voice AI Boss Assistant with its own custom command prompts.</p>
            </div>
          </div>
        </section>

        {/* ZAA — ZAMTECH BOSS ASST. */}
        <section id="zaa-proof" aria-labelledby="zaa-proof-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl grid place-items-center shrink-0 bg-[#42A8E0]/[.12] text-[#42A8E0]"><TerminalSquare size={22} strokeWidth={2.1} /></span>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#42A8E0]">ZAMTECH · BOSS ASSISTANT</p>
            </div>
            <h2 id="zaa-proof-heading" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.05] mt-4 text-[#162F4E] [overflow-wrap:anywhere]">ZAA — Zamtech Boss Asst.</h2>
            <p className="mt-3 text-base sm:text-lg font-extrabold leading-relaxed text-[#42A8E0] [overflow-wrap:anywhere]">Zamtech&apos;s AI Assistant for Solo Field Workers | Run Your Jobs by Text</p>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#2B2B2B] max-w-3xl [overflow-wrap:anywhere]">Text ZAA a work order command and it moves the job for you. No app to open, no office work at night.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
              {zaaProofs.map((proof, i) => (
                <figure key={proof.title} className="rounded-2xl border border-[var(--line)] bg-[#162F4E] overflow-hidden flex flex-col h-full">
                  <button type="button" onClick={() => setZaaLightbox(i)} aria-label={`Enlarge ${proof.title} image`} className="group block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#42A8E0]">
                    <span className="flex h-[320px] sm:h-[360px] lg:h-[380px] items-center justify-center bg-white p-3">
                      <img src={proof.img} alt={proof.alt} className="max-h-full max-w-full h-auto w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]" />
                    </span>
                    <span className="flex items-center justify-center gap-1.5 border-t border-[var(--line)] bg-white px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#42A8E0]">
                      <ZoomIn size={14} aria-hidden="true" /> Click to enlarge
                    </span>
                  </button>
                  <figcaption className="p-5 flex flex-col flex-1 bg-[#162F4E]">
                    <span className="block font-display text-xl font-bold leading-tight text-white [overflow-wrap:anywhere]">{proof.title}</span>
                    <span className="mt-2 block text-sm sm:text-base leading-relaxed text-[#F1F5F9] [overflow-wrap:anywhere]">{proof.desc}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ZAMTECH PROJECTS */}
        <section id="zamtech-projects" aria-labelledby="zamtech-projects-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-9 sm:pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7 sm:mb-9">
            <div><p className="text-xs font-extrabold tracking-[0.22em] text-[#42A8E0]">GROUP 2 · ZAMTECH · SELECTED WORK</p><h2 id="zamtech-projects-heading" className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-2">Zamtech Projects</h2></div>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-relaxed">Zamtech builds together — website, funnel, chatbot, and ZAA.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {zamtechProjects.map((p) => <ProjectCard key={p.title} p={p} />)}
          </div>
        </section>

        {/* PRINCIPLE STRIP */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-9 sm:py-12">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[var(--mist)] p-5 sm:p-6"><p className="text-[11px] font-extrabold tracking-[0.2em] text-[#2EBFA5]">01 · BUILD</p><h2 className="font-display text-xl mt-2">Infrastructure first</h2><p className="text-sm leading-relaxed text-[var(--muted)] mt-2">Ads work best when the funnel, follow-up, and booking path are already ready to receive them.</p></div>
            <div className="rounded-2xl bg-[var(--mist)] p-5 sm:p-6"><p className="text-[11px] font-extrabold tracking-[0.2em] text-[#42A8E0]">02 · CONNECT</p><h2 className="font-display text-xl mt-2">Every step linked</h2><p className="text-sm leading-relaxed text-[var(--muted)] mt-2">Calls, forms, chats, estimates, and work orders connect into one accountable journey.</p></div>
            <div className="rounded-2xl bg-[var(--mist)] p-5 sm:p-6"><p className="text-[11px] font-extrabold tracking-[0.2em] text-[#2EBFA5]">03 · MEASURE</p><h2 className="font-display text-xl mt-2">Results you can trace</h2><p className="text-sm leading-relaxed text-[var(--muted)] mt-2">Clear tracking turns activity into evidence — and evidence into better decisions.</p></div>
          </div>
        </section>

        {/* ZAA DEEP DIVE */}
        <section id="zaa" className="bg-[#162F4E] text-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12">
              <div>
                <p className="text-xs font-extrabold tracking-[0.22em] text-[#A8D46F]">ZAA · INTERNAL OPERATIONS</p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-[-0.03em] mt-3">Voice in.<br />Command out.<br /><span className="text-[#42A8E0]">Work order moving.</span></h2>
                <p className="mt-5 text-white/75 leading-relaxed">Voice → AI interpretation → Command → Work Order engine → Pipeline.</p>
                <div className="mt-7 flex flex-wrap gap-2">{trades.map((t) => <span key={t} className="rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-bold">{t}</span>)}</div>
                <p className="mt-6 text-sm text-white/60 leading-relaxed">Built for field-service businesses that need fast, unambiguous operations — not conversational filler.</p>
              </div>
              <div className="space-y-5">
                <div className="rounded-2xl bg-white/[0.07] border border-white/15 p-5">
                  <div className="flex items-center gap-2 text-[#A8D46F]"><Workflow size={18} /><h3 className="font-display font-bold">Work Order Pipeline</h3></div>
                  <div className="mt-4 space-y-2">{pipeline.map((step, i) => <div key={step} className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-[#2EBFA5] text-[#162F4E] grid place-items-center text-[11px] font-extrabold shrink-0">{i + 1}</span><span className="text-sm font-bold">{step}</span>{i < pipeline.length - 1 && <ArrowRight size={15} className="ml-auto text-white/40 shrink-0" />}</div>)}</div>
                </div>
                <div className="rounded-2xl bg-white p-5 text-[#162F4E]">
                  <h3 className="font-display font-bold">Command vocabulary</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">{commands.map((c) => <code key={c} className="rounded-md bg-[#F2F6F9] px-2 py-1 text-[11px] font-bold [overflow-wrap:anywhere]">{c}</code>)}</div>
                  <p className="mt-4 text-sm leading-relaxed text-[#5B6B7E]">Bid flow: <strong className="text-[#162F4E]">WO BID CREATE → WO BID READY → WO BID SENT → WO APPROVED → WO PAID → WO COMPLETE</strong></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT I ACTUALLY DO */}
        <section id="what-i-do" aria-labelledby="what-i-do-heading" className="bg-[#162F4E] text-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#5EEAD4]">WHAT I ACTUALLY DO</p>
            <h2 id="what-i-do-heading" className="font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-[-0.03em] mt-3 text-white [overflow-wrap:anywhere]">What I Actually Do</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/80 max-w-3xl [overflow-wrap:anywhere]">I&apos;m a startup owner of a digital marketing agency. I picked a couple services, and I stick with em to sell + master em. This is what I built.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#5EEAD4]">01</p>
                <h3 className="font-display text-xl font-bold leading-tight mt-3 text-[#5EEAD4] [overflow-wrap:anywhere]">Upscaled Websites w/ Automations</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Not just a pretty site. Websites built to book, with automations running behind em — follow-up, booking, reminders, all connected.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#5EEAD4]">02</p>
                <h3 className="font-display text-xl font-bold leading-tight mt-3 text-[#5EEAD4] [overflow-wrap:anywhere]">Chatbots</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">24/7 on your website. Answers, qualifies, engages visitors so you don&apos;t lose em while you&apos;re on the job.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#5EEAD4]">03</p>
                <h3 className="font-display text-xl font-bold leading-tight mt-3 text-[#5EEAD4] [overflow-wrap:anywhere]">Funnels</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Built in GoHighLevel. Lead comes in → follow-up goes out → booking happens. Clean, simple, stays on.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#5EEAD4]">04</p>
                <h3 className="font-display text-xl font-bold leading-tight mt-3 text-[#5EEAD4] [overflow-wrap:anywhere]">Tier 1 - Lead Recovery</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">Chatbot + Automation. Catches the leads that slipped — form fills, missed calls, no-shows — and follows up fast before they go cold.</p>
              </article>
              <article className="rounded-2xl bg-[#0E2038] border border-white/15 p-5 sm:p-6 sm:col-span-2 lg:col-span-1">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#5EEAD4]">05</p>
                <h3 className="font-display text-xl font-bold leading-tight mt-3 text-[#5EEAD4] [overflow-wrap:anywhere]">Tier 2 - Maya 24/7 Receptionist</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white [overflow-wrap:anywhere]">AI Voice Agent. Answers incoming calls, books, routes, handles support + billing + info — 24/7. That&apos;s Maya, up top.</p>
              </article>
            </div>
            <p className="mt-8 text-center text-base sm:text-lg font-extrabold leading-relaxed text-white [overflow-wrap:anywhere]">Plus: Social Media Activity — AI content + posting to keep your presence active and healthy.</p>
            <p className="mt-3 text-center text-sm sm:text-base leading-relaxed text-white/70 max-w-3xl mx-auto [overflow-wrap:anywhere]">EchoLabs first. Zamtech second. I build this for small, local service businesses — 1-10 people, doing the work, not sitting at a computer.</p>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
          <div className="rounded-[24px] border border-[var(--line)] bg-[var(--mist)] p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div><p className="text-xs font-extrabold tracking-[0.22em] text-[#2EBFA5]">CAPABILITIES</p><h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">Skills</h2></div>
              <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">A practical stack for building, running, and measuring growth systems.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">{skills.map((s, i) => <span key={s} className={`rounded-full px-4 py-2.5 text-sm font-extrabold border ${i % 3 === 0 ? "bg-[#162F4E] text-white border-[#162F4E]" : i % 3 === 1 ? "bg-white text-[#162F4E] border-[var(--line)]" : "bg-[#A8D46F] text-[#162F4E] border-[#A8D46F]"}`}>{s}</span>)}</div>
            <div className="mt-7 grid sm:grid-cols-3 gap-4 text-sm leading-relaxed">
              <p><strong>Track the journey.</strong><br /><span className="text-[var(--muted)]">From ad click to conversation to booking.</span></p>
              <p><strong>Automate the routine.</strong><br /><span className="text-[var(--muted)]">So teams can focus on the work only people can do.</span></p>
              <p><strong>Keep systems reusable.</strong><br /><span className="text-[var(--muted)]">Templates and snapshots make growth repeatable.</span></p>
            </div>
          </div>
        </section>

        {/* TRANSFERABLE SKILLS */}
        <section id="transferable-skills" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pb-12 sm:pb-16">
          <div className="rounded-[24px] border border-[var(--line)] bg-[var(--mist)] p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold tracking-[0.22em] text-[#2EBFA5]">TRANSFERABLE SKILLS</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#2EBFA5] [overflow-wrap:anywhere]">Transferable Skills - AI Systems &amp; Data Quality</h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#2EBFA5] max-w-3xl">Transferable skills from AI systems building, workflow testing, and production quality control.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {["Data Organization & Information Categorization", "AI Output Review & Evaluation", "Quality Assurance & Error Identification", "Instruction Following & Guideline Compliance", "Workflow Testing & Validation", "Text Review & Content Classification", "Structured Data Entry", "Logical Reasoning & Problem-Solving", "Prompt & Instruction Refinement", "Knowledge Base Structuring"].map((skill) => (
                <div key={skill} className="rounded-2xl border border-[var(--line)] bg-white px-4 py-4 text-[#2EBFA5] shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
                  <span className="text-sm font-extrabold leading-snug [overflow-wrap:anywhere]">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MY STACK */}
        <section id="my-stack" aria-labelledby="my-stack-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pb-12 sm:pb-16">
          <div className="rounded-[24px] border border-[var(--line)] bg-[var(--mist)] p-5 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#2EBFA5]">MY STACK</p>
              <h2 id="my-stack-heading" className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#2EBFA5] [overflow-wrap:anywhere]">My Stack</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#2EBFA5] max-w-3xl">So far — tools I use to build.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Claude", mark: "Cl", bg: "#D97757", fg: "#FFFFFF" },
                { name: "ChatGPT", mark: "GPT", bg: "#10A37F", fg: "#FFFFFF" },
                { name: "Gemini", mark: "✦", bg: "linear-gradient(135deg, #4285F4 0%, #9B72CB 100%)", fg: "#FFFFFF" },
                { name: "GHL", mark: "GH", bg: "#162F4E", fg: "#A8D46F" },
                { name: "Meta AI", mark: "∞", bg: "#0082FB", fg: "#FFFFFF" },
                { name: "Higgsfield", mark: "H", bg: "#7C5CFF", fg: "#FFFFFF" },
                { name: "Suno", mark: "♪", bg: "#111111", fg: "#FFFFFF" },
                { name: "Google Suite", mark: "G", bg: "#4285F4", fg: "#FFFFFF" },
                { name: "Obsidian", mark: "◆", bg: "#7C3AED", fg: "#FFFFFF" },
              ].map((tool) => (
                <div key={tool.name} className="flex items-center gap-2.5 rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[12px] font-extrabold leading-none" style={{ background: tool.bg, color: tool.fg }}>{tool.mark}</span>
                  <span className="text-sm font-extrabold leading-snug text-[#2EBFA5] [overflow-wrap:anywhere]">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" aria-labelledby="contact-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pb-12 sm:pb-16">
          <div className="rounded-[24px] border border-[var(--line)] bg-[var(--mist)] p-5 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#2EBFA5]">CONTACT</p>
              <h2 id="contact-heading" className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#2EBFA5] [overflow-wrap:anywhere]">Contact</h2>
            </div>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2EBFA5] max-w-3xl [overflow-wrap:anywhere]">Let&apos;s build — reach out, no pressure.</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <li className="rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
                <span className="block text-xs font-extrabold tracking-[0.18em] text-[#2EBFA5]">PHONE</span>
                <a href="tel:+19179793668" target="_blank" rel="noopener" className="mt-1 block text-sm font-extrabold leading-snug text-[#2EBFA5] [overflow-wrap:anywhere] hover:text-[#162F4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EBFA5] rounded-sm">+1 917-979-3668</a>
              </li>
              <li className="rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
                <span className="block text-xs font-extrabold tracking-[0.18em] text-[#2EBFA5]">EMAIL</span>
                <a href="mailto:hello@echolabsmarketing.com" target="_blank" rel="noopener" className="mt-1 block text-sm font-extrabold leading-snug text-[#2EBFA5] [overflow-wrap:anywhere] hover:text-[#162F4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EBFA5] rounded-sm">hello@echolabsmarketing.com</a>
              </li>
              <li className="rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
                <span className="block text-xs font-extrabold tracking-[0.18em] text-[#2EBFA5]">LOCATION</span>
                <span className="mt-1 block text-sm font-extrabold leading-snug text-[#2EBFA5] [overflow-wrap:anywhere]">South Florida</span>
              </li>
              <li className="rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(22,47,78,0.06)]">
                <span className="block text-xs font-extrabold tracking-[0.18em] text-[#2EBFA5]">FACEBOOK</span>
                <a href="https://www.facebook.com/profile.php?id=61595004720954" target="_blank" rel="noopener" className="mt-1 block text-sm font-extrabold leading-snug text-[#2EBFA5] [overflow-wrap:anywhere] hover:text-[#162F4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EBFA5] rounded-sm">EchoLabs on Facebook</a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-[#162F4E] text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="font-display font-bold tracking-[0.14em] text-base [overflow-wrap:anywhere]">ECHOLABS MARKETING</span>
          <span className="text-sm text-white/60">Portfolio</span>
        </div>
        <div className="h-1 flex"><span className="flex-1 bg-[#42A8E0]" /><span className="flex-1 bg-[#2EBFA5]" /><span className="flex-1 bg-[#A8D46F]" /></div>
      </footer>

      {lightbox !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${mayaProofs[lightbox].title} — enlarged view`} onClick={() => setLightbox(null)} className="fixed inset-0 z-50 overflow-y-auto bg-[#0E2038]/90 pt-[max(1rem,var(--safe-area-inset-top))] pb-6">
          <div className="min-h-full flex items-center justify-center px-4">
            <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-4xl rounded-[22px] bg-white p-3 sm:p-4 shadow-2xl">
              <button type="button" onClick={() => setLightbox(null)} aria-label="Close enlarged image" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#162F4E] text-white hover:bg-[#2EBFA5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EBFA5] focus-visible:ring-offset-2">
                <X size={20} aria-hidden="true" />
              </button>
              <img src={mayaProofs[lightbox].img} alt={mayaProofs[lightbox].alt} className="w-full h-auto max-h-[calc(100dvh-var(--safe-area-inset-top)-6rem)] object-contain bg-white rounded-xl" />
              <div className="px-2 pt-4 pb-2 text-center">
                <p className="font-display text-xl sm:text-2xl font-bold leading-tight text-[#2EBFA5] [overflow-wrap:anywhere]">{mayaProofs[lightbox].title}</p>
                <p className="mt-1 text-sm sm:text-base leading-relaxed text-[#2B2B2B] [overflow-wrap:anywhere]">{mayaProofs[lightbox].desc}</p>
                <p className="mt-2 text-xs font-bold text-[var(--muted)]">Click outside the image or the X to close</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {zaaLightbox !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${zaaProofs[zaaLightbox].title} — enlarged view`} onClick={() => setZaaLightbox(null)} className="fixed inset-0 z-50 overflow-y-auto bg-[#0E2038]/90 pt-[max(1rem,var(--safe-area-inset-top))] pb-6">
          <div className="min-h-full flex items-center justify-center px-4">
            <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-4xl rounded-[22px] bg-white p-3 sm:p-4 shadow-2xl">
              <button type="button" onClick={() => setZaaLightbox(null)} aria-label="Close enlarged image" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#162F4E] text-white hover:bg-[#42A8E0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42A8E0] focus-visible:ring-offset-2">
                <X size={20} aria-hidden="true" />
              </button>
              <img src={zaaProofs[zaaLightbox].img} alt={zaaProofs[zaaLightbox].alt} className="w-full h-auto max-h-[calc(100dvh-var(--safe-area-inset-top)-6rem)] object-contain bg-white rounded-xl" />
              <div className="px-2 pt-4 pb-2 text-center">
                <p className="font-display text-xl sm:text-2xl font-bold leading-tight text-[#162F4E] [overflow-wrap:anywhere]">{zaaProofs[zaaLightbox].title}</p>
                <p className="mt-1 text-sm sm:text-base leading-relaxed text-[#2B2B2B] [overflow-wrap:anywhere]">{zaaProofs[zaaLightbox].desc}</p>
                <p className="mt-2 text-xs font-bold text-[var(--muted)]">Click outside the image or the X to close</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
