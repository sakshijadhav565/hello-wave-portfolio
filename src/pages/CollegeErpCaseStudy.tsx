import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileText,
  Layers3,
  Link2,
  Play,
  Smartphone,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { getErpCaseStudyImage } from "@/lib/erpCaseStudyAssets";

type CaseImage = {
  filename: string;
  caption: string;
};

const imageCatalog: CaseImage[] = [
  { filename: "00-cover-desktop-home.jpg", caption: "Desktop home dashboard — the College ERP redesign" },
  { filename: "00-cover-mobile-home.jpg", caption: "Mobile home dashboard — quick access to the semester" },
  { filename: "00-cover-mobile-attendance.jpg", caption: "Mobile attendance screen — subject-level progress" },
  { filename: "01-research-methods.jpg", caption: "Research methods and what each method revealed" },
  { filename: "02-survey-results.jpg", caption: "Survey results — reliability, navigation, and student requests" },
  { filename: "03-interviews-reviews.jpg", caption: "Interview themes and student reviews in their own words" },
  { filename: "04-heuristic-evaluation.jpg", caption: "Heuristic evaluation of the existing student portal" },
  { filename: "05-observation-logbook.jpg", caption: "Observation logbook — when and where students use the ERP" },
  { filename: "06-cultural-probe-kit.jpg", caption: "Inside My ERP World — the seven-part cultural probe kit" },
  { filename: "07-probe-emotion-meter.jpg", caption: "Cultural probe 03 — the student emotion meter" },
  { filename: "08-affinity-map-1.jpg", caption: "Affinity map one — 48 student notes grouped by theme" },
  { filename: "09-affinity-map-2.jpg", caption: "Affinity map two — clusters and triangulated insights" },
  { filename: "10-persona-aditi.jpg", caption: "Aditi — the phone-first third-year engineering student" },
  { filename: "11-empathy-map.jpg", caption: "Aditi's empathy map — what she says, thinks, does, and feels" },
  { filename: "12-journey-map.jpg", caption: "Aditi checks attendance and her answer sheet before the defaulter list" },
  { filename: "13-pain-points-opportunities.jpg", caption: "Pain points translated into prioritised design opportunities" },
  { filename: "14-epics-user-stories.jpg", caption: "Eight product epics and their student-centred user stories" },
  { filename: "15-ui-kit-foundations.jpg", caption: "Campus Blue foundations — colour, type, spacing, and modes" },
  { filename: "16-ui-kit-components-icons.jpg", caption: "Campus Blue component library — variants and icon set" },
  { filename: "20-mobile-login.jpg", caption: "Login — clear errors and an email reset path" },
  { filename: "21-mobile-home.jpg", caption: "Home — the semester at a glance" },
  { filename: "22-mobile-attendance.jpg", caption: "Attendance — dated totals, broken down by subject" },
  { filename: "23-mobile-results.jpg", caption: "Results — SGPA, CGPA, and marks in one place" },
  { filename: "24-mobile-answer-sheet.jpg", caption: "Answer sheet — readable zoom that stays in place" },
  { filename: "25-mobile-assignments.jpg", caption: "Assignments — file limits and deadlines shown up front" },
  { filename: "26-mobile-receipt.jpg", caption: "Submission receipt — proof, timestamp, and reference ID" },
  { filename: "27-mobile-fees.jpg", caption: "Fees — payment status, breakdown, and next steps" },
  { filename: "28-mobile-grievances.jpg", caption: "Grievances — ticket number and a clear progress tracker" },
  { filename: "29-mobile-notices.jpg", caption: "Notices — urgent information first, with search and filters" },
  { filename: "30-mobile-home-dark.jpg", caption: "Dark mode — the same home screen with semantic colour tokens" },
  { filename: "40-desktop-home.jpg", caption: "Desktop home — dashboard and navigation" },
  { filename: "41-desktop-attendance.jpg", caption: "Desktop attendance — filters, updated dates, and subject detail" },
  { filename: "42-desktop-fees.jpg", caption: "Desktop fees — payment history and receipts" },
  { filename: "43-desktop-grievances.jpg", caption: "Desktop grievances — categories, tickets, and status" },
  { filename: "44-desktop-notices.jpg", caption: "Desktop notices — priority, filters, and saved items" },
  { filename: "45-desktop-login.jpg", caption: "Desktop login — a focused sign-in experience" },
];

const imagesByFilename = Object.fromEntries(
  imageCatalog.map((image) => [image.filename, image]),
) as Record<string, CaseImage>;

function getImage(filename: string): CaseImage {
  return imagesByFilename[filename] ?? { filename, caption: filename };
}

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Research" },
  { id: "synthesis", label: "Synthesis" },
  { id: "plan", label: "Plan" },
  { id: "design-system", label: "Design System" },
  { id: "screens", label: "Screens" },
  { id: "prototype", label: "Prototype" },
  { id: "reflection", label: "Reflection" },
  { id: "links", label: "Links" },
];

const researchArtifacts = imageCatalog.slice(3, 10);

const researchStats = [
  { value: 56.8, label: "rated navigation 1 out of 5", accent: "text-secondary" },
  { value: 93.2, label: "face frequent bugs", accent: "text-primary" },
  { value: 86.4, label: "find grievance submission difficult", accent: "text-secondary" },
  { value: 59.1, label: "have login issues", accent: "text-primary" },
];

const insights = [
  "Students get lost before the task starts.",
  "A phone tool was not built for phones.",
  "Silence after an action breeds distrust.",
  "The higher the stakes, the worse the failure feels.",
  "When the ERP cannot help, students ask people.",
  "Stale information is worse than no information.",
];

const howMightWe = [
  "Make every action end with a clear, trustworthy status?",
  "Help students find anything within two taps?",
  "Design the ERP for the phone first?",
  "Keep sessions, uploads, and documents dependable when it matters most?",
  "Answer students' questions inside the ERP instead of on WhatsApp?",
  "Show information students can trust is up to date?",
];

const epics = [
  ["Grievance & Support", "No confirmation, no ticket, no updates", "High"],
  ["Fees & Payments", "Unclear status causes panic; receipts are hard to find", "High"],
  ["Assignments & Documents", "Uploads fail silently; answer sheets are hard to read", "High"],
  ["Dashboard & Navigation", "Students get stuck before the task starts", "High"],
  ["Mobile Experience", "Overlaps, hidden buttons, and documents that will not open", "High"],
  ["Attendance & Results", "Stale attendance; results are buried", "Medium"],
  ["Login & Sessions", "Random logouts and slow OTPs", "Medium"],
  ["Notifications & Notices", "Important notices arrive late", "Medium"],
];

const informationArchitecture = [
  { title: "Home", items: ["Urgent banner", "Attendance · CGPA", "Coming up", "Quick access", "Search"] },
  { title: "Academics", items: ["Attendance", "Report a mismatch", "Results", "Answer sheet · Ask a doubt", "Assignments · Upload"] },
  { title: "Fees", items: ["Summary", "Pay now", "Confirmation · Receipt", "Breakdown", "Failed-payment help"] },
  { title: "Alerts", items: ["Notices", "Urgent · Exams · Placements", "Search & filters", "Saved"] },
  { title: "Profile", items: ["Grievances", "New · Tracker", "Help & FAQ", "Dark mode", "Sign out"] },
];

const taskFlows = [
  {
    title: "Submit an assignment and get proof",
    steps: ["Home", "Coming up", "Assignment page · limits", "Choose file", "PDF/DOCX under 20 MB?", "Upload progress", "Receipt · time + ID"],
    branch: "If the file is wrong, a clear error explains what failed and how to fix it.",
  },
  {
    title: "Check attendance before the defaulter list",
    steps: ["Home", "Attendance card · updated time", "By subject", "Below 75%?", "Attend next 2 / miss 3"],
    branch: "Report a mismatch → confirmation with an expected reply time.",
  },
  {
    title: "Pay a fee, including a failed payment",
    steps: ["Fees", "Pending ₹25,000", "Pay now", "Confirm amount + method", "Paid · transaction ID · receipt"],
    branch: "A failed-payment banner explains the refund timeline and prevents duplicate charges.",
  },
  {
    title: "Raise and track a grievance",
    steps: ["Grievances", "FAQ answers it?", "Choose category + describe", "Ticket number", "Received → In review → Resolved"],
    branch: "When an FAQ solves it, students get an answer in about a minute without opening a ticket.",
  },
];

const tokenRows = [
  { name: "bg/canvas", light: "#F1F4F9", dark: "#0C1018" },
  { name: "bg/surface", light: "#FFFFFF", dark: "#151B26" },
  { name: "bg/brand", light: "#1F52CC", dark: "#163780" },
  { name: "text/primary", light: "#151B26", dark: "#F8FAFC" },
  { name: "text/secondary", light: "#46546A", dark: "#A9B4C5" },
  { name: "action/primary", light: "#1F52CC", dark: "#5B8AF0" },
  { name: "status/success-fg", light: "#1A8754", dark: "#7FD3A6" },
  { name: "status/warning-fg", light: "#A86A00", dark: "#F2C46B" },
  { name: "status/error-fg", light: "#C8322B", dark: "#F59A93" },
  { name: "status/info-fg", light: "#1A43A6", dark: "#8DB0F7" },
];

const mobileScreens = [
  ["20-mobile-login.jpg", "Login: clear errors, email reset"],
  ["21-mobile-home.jpg", "Home: everything at a glance"],
  ["22-mobile-attendance.jpg", "Attendance: dated, per subject"],
  ["23-mobile-results.jpg", "Results: SGPA, CGPA, marks"],
  ["24-mobile-answer-sheet.jpg", "Answer sheet: zoom that stays"],
  ["25-mobile-assignments.jpg", "Assignments: limits up front"],
  ["26-mobile-receipt.jpg", "Receipt: proof of submission"],
  ["27-mobile-fees.jpg", "Fees: status and refunds"],
  ["28-mobile-grievances.jpg", "Grievances: ticket and tracker"],
  ["29-mobile-notices.jpg", "Notices: urgent first, searchable"],
].map(([filename]) => getImage(filename));

const desktopScreens = [
  "40-desktop-home.jpg",
  "41-desktop-attendance.jpg",
  "42-desktop-fees.jpg",
  "43-desktop-grievances.jpg",
  "44-desktop-notices.jpg",
  "45-desktop-login.jpg",
].map(getImage);

const tokenCode = `:root {
  --color-bg-surface: var(--primitive-gray-0);
  --color-text-primary: var(--primitive-gray-900);
  --color-action-primary: var(--primitive-blue-600);
  --space-4: 16px;
  --radius-md: 10px;
  --font-size-md: 16px;
}

:root[data-theme="dark"] {
  --color-bg-surface: var(--primitive-gray-900);
  --color-text-primary: var(--primitive-gray-25);
  --color-action-primary: var(--primitive-blue-400);
}`;

function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const observed = sectionLinks
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (!observed.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const firstVisible = visible[0];
        if (firstVisible) setActiveSection(firstVisible.target.id);
      },
      { rootMargin: "-22% 0px -68% 0px", threshold: [0, 0.1, 0.4] },
    );

    observed.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}

function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".erp-case-study [data-scroll-reveal]"),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.setAttribute("data-revealed", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-revealed", "true");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function useCountUp(target: number) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setValue(target);
        return;
      }
      const start = performance.now();
      const duration = 1000;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(target * eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return { ref, value };
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 max-w-3xl" data-scroll-reveal="true">
      <p className="mb-3 font-mono text-xs uppercase text-secondary">{eyebrow}</p>
      <h2 className="font-body text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/65 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function ImageTrigger({
  image,
  onOpen,
  imageClassName = "",
  priority = false,
}: {
  image: CaseImage;
  onOpen: (filename: string) => void;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={() => onOpen(image.filename)}
      aria-label={`Open full-screen image: ${image.caption}`}
      className="group relative block h-auto w-full overflow-hidden rounded-lg p-0 text-left hover:bg-transparent focus-visible:ring-2 focus-visible:ring-secondary"
    >
      <img
        src={getErpCaseStudyImage(image.filename)}
        alt={image.caption}
        loading="lazy"
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`block w-full transition-transform duration-500 group-hover:scale-[1.015] ${imageClassName}`}
      />
      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-background/85 px-3 py-1.5 text-xs text-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        View full size <ArrowDownRight size={13} />
      </span>
    </Button>
  );
}

function ArtifactFigure({
  image,
  onOpen,
  className = "",
  imageClassName = "aspect-[1.42] object-contain bg-background/70",
}: {
  image: CaseImage;
  onOpen: (filename: string) => void;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <figure
      className={`min-w-0 overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.025] ${className}`}
      data-scroll-reveal="true"
    >
      <ImageTrigger image={image} onOpen={onOpen} imageClassName={imageClassName} />
      <figcaption className="px-3 py-3 text-sm leading-relaxed text-foreground/65 sm:px-4">
        {image.caption}
      </figcaption>
    </figure>
  );
}

function StatCounter({ value, label, accent }: { value: number; label: string; accent: string }) {
  const { ref, value: count } = useCountUp(value);
  return (
    <div className="rounded-lg border border-foreground/10 bg-foreground/[0.035] p-5 sm:p-6" data-scroll-reveal="true">
      <p className={`font-body text-3xl font-bold tabular-nums sm:text-4xl ${accent}`}>
        <span ref={ref}>{count.toFixed(1)}</span>%
      </p>
      <p className="mt-2 text-sm leading-relaxed text-foreground/65">{label}</p>
    </div>
  );
}

function ExternalLinkButton({
  href,
  children,
  variant = "outline",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "outline" | "secondary" | "ghost";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </Button>
  );
}

function ProcessStep({ index, title, detail }: { index: string; title: string; detail: string }) {
  return (
    <div className="relative min-w-0" data-scroll-reveal="true">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-secondary/35 bg-secondary/10 font-mono text-xs text-secondary">
          {index}
        </span>
        <span className="hidden h-px flex-1 bg-gradient-to-r from-secondary/40 to-primary/20 last:hidden md:block" />
      </div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-foreground/60">{detail}</p>
    </div>
  );
}

export default function CollegeErpCaseStudy() {
  const activeSection = useSectionNavigation();
  useScrollReveal();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [tokenMode, setTokenMode] = useState<"light" | "dark">("light");
  const [screenTab, setScreenTab] = useState<"mobile" | "dark" | "desktop">("mobile");
  const [screenIndex, setScreenIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const openImage = (filename: string) => {
    const index = imageCatalog.findIndex((image) => image.filename === filename);
    if (index >= 0) setLightboxIndex(index);
  };

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const ogType = document.querySelector<HTMLMetaElement>('meta[property="og:type"]');
    const twitterCard = document.querySelector<HTMLMetaElement>('meta[name="twitter:card"]');
    const previousDescription = description?.content ?? "";
    const previousOgTitle = ogTitle?.content ?? "";
    const previousOgDescription = ogDescription?.content ?? "";
    const previousOgType = ogType?.content ?? "";
    const previousTwitterCard = twitterCard?.content ?? "";

    document.title = "College ERP Redesign | Sakshi Codes";
    if (description) description.content = "A phone-first College ERP redesign, from student research and synthesis to a tokenised UI kit and working prototype.";
    if (ogTitle) ogTitle.content = "College ERP Redesign | Sakshi Codes";
    if (ogDescription) ogDescription.content = "A phone-first College ERP redesign, from student research and synthesis to a tokenised UI kit and working prototype.";
    if (ogType) ogType.content = "website";
    if (twitterCard) twitterCard.content = "summary";
    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
      if (ogTitle) ogTitle.content = previousOgTitle;
      if (ogDescription) ogDescription.content = previousOgDescription;
      if (ogType) ogType.content = previousOgType;
      if (twitterCard) twitterCard.content = previousTwitterCard;
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxIndex((index) => index === null ? null : (index + 1) % imageCatalog.length);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxIndex((index) => index === null ? null : (index - 1 + imageCatalog.length) % imageCatalog.length);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  useEffect(() => setScreenIndex(0), [screenTab]);

  const copyTokens = async () => {
    try {
      await navigator.clipboard.writeText(tokenCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const activeScreenSet = screenTab === "desktop" ? desktopScreens : mobileScreens;
  const currentScreen = activeScreenSet[Math.min(screenIndex, activeScreenSet.length - 1)];
  const currentLightboxImage = lightboxIndex === null ? null : imageCatalog[lightboxIndex];

  return (
    <div className="erp-case-study min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />

      <main>
        <section className="relative mx-auto max-w-[1100px] px-4 pb-10 pt-7 sm:px-6 sm:pt-10 lg:pb-14">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 size-[26rem] rounded-full bg-secondary/[0.07] blur-[110px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-44 size-[23rem] rounded-full bg-primary/[0.045] blur-[110px]" />
          <div className="relative z-10">
            <Button asChild variant="ghost" size="sm" className="mb-8 -ml-3 text-foreground/65 hover:text-secondary">
              <Link to="/#projects"><ArrowLeft size={15} /> Back to projects</Link>
            </Button>

            <div className="grid items-center gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-10">
              <div data-scroll-reveal="true" className="relative z-10">
                <p className="mb-4 font-mono text-xs uppercase text-secondary sm:text-sm">
                  UI/UX Group Project <span className="text-foreground/35">·</span> Case Study <span className="text-foreground/35">·</span> 2026
                </p>
                <h1 className="max-w-[640px] font-body text-4xl font-bold leading-[1.18] text-foreground sm:text-5xl lg:text-[54px]">
                  A college ERP that works on your phone and tells you when things are done.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/68 sm:text-lg">
                  We redesigned our college's student ERP portal end to end: from surveys, interviews, and cultural probes, to a tokenised UI kit in Figma, to a working front-end prototype.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ExternalLinkButton href="https://reliable-brioche-484a0e.netlify.app" variant="secondary">
                    <Play size={15} /> Live prototype
                  </ExternalLinkButton>
                  <ExternalLinkButton href="https://www.figma.com/design/3EdxdnAHRP0BdxJVnfWIBZ/Untitled?node-id=0-1&t=FQhqWmRtwnlcdeDS-1">
                    <Layers3 size={15} /> Figma file
                  </ExternalLinkButton>
                  <ExternalLinkButton href="https://erp-probe-kit.netlify.app/">
                    <ExternalLink size={15} /> Cultural probe kit
                  </ExternalLinkButton>
                </div>
              </div>

              <div className="relative mx-auto min-h-[310px] w-full max-w-[600px] sm:min-h-[420px]" data-scroll-reveal="true">
                <div aria-hidden="true" className="absolute inset-x-8 top-12 h-64 rounded-full bg-secondary/[0.07] blur-[80px]" />
                <div className="absolute left-0 right-[5%] top-8 z-10 overflow-hidden rounded-lg border border-foreground/15 bg-background p-1.5 shadow-2xl sm:left-4 sm:right-[8%] sm:top-8">
                  <ImageTrigger image={getImage("00-cover-desktop-home.jpg")} onOpen={openImage} imageClassName="aspect-[1.4] rounded-md object-cover" priority />
                </div>
                <div className="absolute bottom-1 left-[9%] z-20 w-[25%] overflow-hidden rounded-[18px] border border-foreground/25 bg-background p-1 shadow-2xl sm:bottom-0 sm:left-[12%] sm:w-[24%]">
                  <ImageTrigger image={getImage("00-cover-mobile-home.jpg")} onOpen={openImage} imageClassName="aspect-[9/19] rounded-[13px] object-cover" />
                </div>
                <div className="absolute right-[2%] top-[23%] z-20 w-[24%] overflow-hidden rounded-[18px] border border-foreground/25 bg-background p-1 shadow-2xl sm:right-[2%] sm:top-[25%] sm:w-[23%]">
                  <ImageTrigger image={getImage("00-cover-mobile-attendance.jpg")} onOpen={openImage} imageClassName="aspect-[9/19] rounded-[13px] object-cover" />
                </div>
                <div className="absolute bottom-[5%] right-[22%] z-30 flex items-center gap-2 rounded-full border border-secondary/25 bg-background/90 px-3 py-2 text-xs text-foreground/75 shadow-lg backdrop-blur-md sm:bottom-[6%] sm:right-[27%]">
                  <span className="size-2 rounded-full bg-secondary" /> Phone-first, status-clear
                </div>
              </div>
            </div>

            <div className="mt-11 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <InfoCard title="Team" icon={<Layers3 size={15} />}>
                Saur Deshmukh, Paarth Mahadik, Sakshi Jadhav, Anushka Kenia, Aishani Singh, Shreesh Patil, Palash Shah
              </InfoCard>
              <InfoCard title="Methods" icon={<ClipboardCheck size={15} />}>
                Survey 40+, interviews, reviews, heuristic evaluation, observation logbook, cultural probes
              </InfoCard>
              <InfoCard title="Deliverables" icon={<FileText size={15} />}>
                11 mobile + 6 desktop screens, Campus Blue UI kit, exportable variables, live prototype
              </InfoCard>
              <InfoCard title="Tools" icon={<Smartphone size={15} />}>
                Figma, HTML/CSS/JavaScript, Netlify
              </InfoCard>
            </div>
          </div>
        </section>

        <nav aria-label="Case study sections" className="sticky top-[60px] z-40 border-y border-foreground/10 bg-background/90 backdrop-blur-md">
          <div className="scrollbar-hide mx-auto flex max-w-[1100px] gap-1 overflow-x-auto px-3 py-2 sm:px-6">
            {sectionLinks.map(({ id, label }) => (
              <Button
                key={id}
                asChild
                variant="ghost"
                size="sm"
                aria-current={activeSection === id ? "location" : undefined}
                className={`shrink-0 rounded-full px-3 text-xs ${activeSection === id ? "bg-secondary/10 text-secondary" : "text-foreground/60 hover:text-foreground"}`}
              >
                <a href={`#${id}`}>{label}</a>
              </Button>
            ))}
          </div>
        </nav>

        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <section id="role" className="scroll-mt-32 border-b border-foreground/10 py-10 md:py-12">
            <div className="grid gap-5 rounded-lg border border-secondary/20 bg-gradient-to-br from-secondary/[0.08] via-foreground/[0.025] to-primary/[0.045] p-5 sm:p-7 md:grid-cols-[0.72fr_1.28fr] md:items-center" data-scroll-reveal="true">
              <div>
                <p className="font-mono text-xs uppercase text-secondary">My role</p>
                <h2 className="mt-2 font-body text-2xl font-bold">What I did</h2>
              </div>
              <div>
                <p className="text-base leading-relaxed text-foreground/75">
                  I helped connect student research to a clearer mobile-first experience—bringing evidence, task flows, and interface decisions together from discovery through prototype.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Research synthesis", "Student journey", "Mobile-first flows", "Interface design"].map((item) => (
                    <span key={item} className="rounded-full border border-secondary/20 bg-secondary/[0.06] px-3 py-1 text-xs text-secondary">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="overview" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading eyebrow="01 / Overview" title="The portal every student uses, and nobody likes" />
            <p className="mb-7 max-w-4xl text-lg leading-relaxed text-foreground/70" data-scroll-reveal="true">
              Students rely on the College ERP for attendance, results, assignments, fees, and grievances. Our survey showed 56.8% rated navigation 1 out of 5 and 93.2% face frequent bugs. We set out to find out why—and design something students could trust.
            </p>
            <div className="grid gap-3 md:grid-cols-3">
              <StoryCard eyebrow="Problem" accent="border-primary/25" title="Admin-first, not student-first">
                Students get lost in admin-style menus, the portal breaks on phones, and actions end without confirmation—so they turn to WhatsApp groups, seniors, and office visits.
              </StoryCard>
              <StoryCard eyebrow="Goal" accent="border-secondary/25" title="Find it in two taps. Know it worked.">
                A phone-first portal with a clear dashboard, plain labels, and a visible status after every action.
              </StoryCard>
              <StoryCard eyebrow="Outcome" accent="border-primary/25" title="Research carried into delivery">
                17 final screens in Figma, a Campus Blue UI kit with exportable Light/Dark variables, and a working front-end prototype.
              </StoryCard>
            </div>

            <div className="mt-10 border-t border-foreground/10 pt-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <h3 className="font-body text-xl font-semibold">From student evidence to a working product</h3>
                <span className="hidden font-mono text-xs uppercase text-foreground/40 sm:inline">The process</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-5">
                <ProcessStep index="01" title="Discover" detail="Research" />
                <ProcessStep index="02" title="Define" detail="Synthesis" />
                <ProcessStep index="03" title="Plan" detail="Structure" />
                <ProcessStep index="04" title="Design" detail="System & UI" />
                <ProcessStep index="05" title="Deliver" detail="Prototype" />
              </div>
            </div>
          </section>

          <section id="research" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading
              eyebrow="02 / Research"
              title="Six methods, from ‘how many’ to ‘why’"
              description="We paired the scale of a survey with the context of interviews, observation, and cultural probes—then checked patterns against usability standards and comparable products."
            />

            <div className="mb-8 grid gap-3 md:grid-cols-3">
              <StoryCard eyebrow="Pattern library" title="Google Classroom & Moodle">
                Assignments sorted by due date, with a status chip on every task.
              </StoryCard>
              <StoryCard eyebrow="Trust signals" title="UPI and banking apps">
                Every action ends with a transaction ID and receipt—a pattern we applied to fees, uploads, and grievances.
              </StoryCard>
              <StoryCard eyebrow="Usability & access" title="Standards we checked">
                Nielsen's 10 heuristics, touch targets of at least 44px, and text contrast in both themes.
              </StoryCard>
            </div>

            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h3 className="font-body text-xl font-semibold">What students told us</h3>
              <span className="text-xs text-foreground/45">Google Form survey · 40+ students</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {researchStats.map((stat) => <StatCounter key={stat.label} {...stat} />)}
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-2">
              {researchArtifacts.map((image) => (
                <ArtifactFigure key={image.filename} image={image} onOpen={openImage} />
              ))}
            </div>

            <div className="mt-8 grid gap-5 rounded-lg border border-primary/20 bg-primary/[0.035] p-5 sm:p-7 md:grid-cols-[1fr_auto] md:items-center" data-scroll-reveal="true">
              <div>
                <p className="font-mono text-xs uppercase text-primary">Cultural probe · 7 prompts · 2–3 days</p>
                <h3 className="mt-2 font-body text-2xl font-bold">Inside My ERP World</h3>
                <p className="mt-3 max-w-3xl leading-relaxed text-foreground/68">
                  A digital kit students filled in over two to three days: My ERP Moments, Where Did I Get Stuck?, Emotion Meter, Fix This Experience, A Day with ERP, When ERP Fails Me, and My Ideal ERP—with sketch pads and photo uploads.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-foreground/55">
                  {[
                    "My ERP Moments", "Where Did I Get Stuck?", "Emotion Meter", "Fix This Experience", "A Day with ERP", "When ERP Fails Me", "My Ideal ERP",
                  ].map((probe) => <span key={probe} className="rounded-full border border-foreground/10 px-2.5 py-1">{probe}</span>)}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 md:max-w-[220px] md:flex-col">
                <ExternalLinkButton href="https://erp-probe-kit.netlify.app/" variant="secondary" className="w-full justify-center">
                  Open the probe kit <ExternalLink size={14} />
                </ExternalLinkButton>
                <ExternalLinkButton href="https://claude.ai/artifact/PPRepQwmVZ3fyKFtHGe2Hh" className="w-full justify-center">
                  Probe findings report <ExternalLink size={14} />
                </ExternalLinkButton>
              </div>
            </div>
          </section>

          <section id="synthesis" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading
              eyebrow="03 / Synthesis"
              title="48 notes, 8 clusters, 6 insights"
              description="We tagged each finding with its source method, grouped notes by the underlying problem, and kept an insight only when at least four methods pointed to it."
            />
            <div className="grid gap-4 md:grid-cols-2">
              <ArtifactFigure image={getImage("08-affinity-map-1.jpg")} onOpen={openImage} />
              <ArtifactFigure image={getImage("09-affinity-map-2.jpg")} onOpen={openImage} />
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {insights.map((insight, index) => (
                <div key={insight} className="flex gap-3 rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4" data-scroll-reveal="true">
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-xs ${index % 2 === 0 ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}>
                    0{index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-foreground/75">{insight}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
              <ArtifactFigure image={getImage("10-persona-aditi.jpg")} onOpen={openImage} imageClassName="aspect-[1.25] object-contain bg-background/70" />
              <div className="flex flex-col justify-center rounded-lg border border-secondary/20 bg-secondary/[0.04] p-6 sm:p-8" data-scroll-reveal="true">
                <p className="font-mono text-xs uppercase text-secondary">Meet Aditi · phone-first TE student</p>
                <blockquote className="mt-5 font-body text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl">
                  “I just want to know where I stand, without asking five people.”
                </blockquote>
                <p className="mt-5 text-sm leading-relaxed text-foreground/60">
                  Aditi checks attendance and her answer sheet before the defaulter list. She needs current information, a reliable way to read documents, and a next step she can trust.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {["Wants certainty", "Checks on mobile", "Deadlines raise the stakes"].map((tag) => (
                    <span key={tag} className="rounded-full border border-secondary/20 bg-secondary/[0.05] px-3 py-1 text-xs text-secondary">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <ArtifactFigure image={getImage("11-empathy-map.jpg")} onOpen={openImage} />
              <ArtifactFigure image={getImage("12-journey-map.jpg")} onOpen={openImage} />
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-lg border border-primary/25 bg-primary/[0.04] p-5 sm:p-7" data-scroll-reveal="true">
                <p className="font-mono text-xs uppercase text-primary">Problem statement</p>
                <blockquote className="mt-4 font-body text-lg font-medium leading-relaxed text-foreground/85 sm:text-xl">
                  Students who use the College ERP mostly on their phones, often near deadlines, struggle to find what they need in a confusing, admin-style structure and cannot tell whether submissions, payments, and grievances have gone through. Information is often out of date and there is no help inside the portal, so routine tasks turn into stress.
                </blockquote>
              </div>
              <ArtifactFigure image={getImage("13-pain-points-opportunities.jpg")} onOpen={openImage} imageClassName="h-full min-h-[280px] object-contain bg-background/70" />
            </div>

            <div className="mt-8">
              <h3 className="mb-4 font-body text-xl font-semibold">How might we…</h3>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {howMightWe.map((question, index) => (
                  <div key={question} className="rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4" data-scroll-reveal="true">
                    <span className="font-mono text-xs text-secondary">HMW · 0{index + 1}</span>
                    <p className="mt-2 leading-relaxed text-foreground/75">{question}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="plan" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading
              eyebrow="04 / Plan"
              title="Epics, user stories, and flows"
              description="We turned each insight into an epic with four user stories, mapped the information architecture around student tasks, and drew flows for the four highest-stakes tasks."
            />
            <ArtifactFigure image={getImage("14-epics-user-stories.jpg")} onOpen={openImage} imageClassName="aspect-[1.85] object-contain bg-background/70" />

            <div className="mt-8 overflow-hidden rounded-lg border border-foreground/10" data-scroll-reveal="true">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] border-collapse text-left text-sm">
                  <thead className="bg-foreground/[0.045] text-xs uppercase text-foreground/50">
                    <tr>
                      <th className="px-4 py-3 font-mono font-medium">Epic</th>
                      <th className="px-4 py-3 font-mono font-medium">What students told us</th>
                      <th className="px-4 py-3 font-mono font-medium">Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {epics.map(([epic, feedback, priority]) => (
                      <tr key={epic} className="border-t border-foreground/10">
                        <td className="px-4 py-3.5 font-medium text-foreground">{epic}</td>
                        <td className="px-4 py-3.5 text-foreground/65">{feedback}</td>
                        <td className="px-4 py-3.5">
                          <span className={`rounded-full px-2.5 py-1 text-xs ${priority === "High" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>{priority}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-9">
              <h3 className="mb-2 font-body text-xl font-semibold">Information architecture</h3>
              <p className="mb-5 max-w-3xl text-sm leading-relaxed text-foreground/60">
                The five sections map to the mobile bottom navigation; on desktop they appear in the sidebar.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {informationArchitecture.map((column, index) => (
                  <div key={column.title} className="rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4" data-scroll-reveal="true">
                    <h4 className={`font-mono text-xs uppercase ${index % 2 === 0 ? "text-secondary" : "text-primary"}`}>{column.title}</h4>
                    <ul className="mt-3 space-y-2">
                      {column.items.map((item) => <li key={item} className="rounded-md border border-foreground/10 bg-background/50 px-2.5 py-2 text-xs leading-relaxed text-foreground/70">{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="font-body text-xl font-semibold">Four flows, designed around proof</h3>
                  <p className="mt-1 text-sm text-foreground/55">Each branch shows how the experience handles a likely failure.</p>
                </div>
                <span className="font-mono text-xs uppercase text-secondary">Happy path + recovery</span>
              </div>
              <div className="space-y-3">
                {taskFlows.map((flow, index) => (
                  <div key={flow.title} className="rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4 sm:p-5" data-scroll-reveal="true">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-secondary">0{index + 1}</span>
                      <h4 className="font-semibold text-foreground">{flow.title}</h4>
                    </div>
                    <div className="scrollbar-hide mt-4 flex items-center gap-2 overflow-x-auto pb-2">
                      {flow.steps.map((step, stepIndex) => (
                        <div key={step} className="flex shrink-0 items-center gap-2">
                          <span className="max-w-[180px] rounded-md border border-secondary/15 bg-secondary/[0.045] px-3 py-2 text-xs leading-relaxed text-foreground/75">{step}</span>
                          {stepIndex < flow.steps.length - 1 && <ArrowRight size={14} className="shrink-0 text-secondary/55" />}
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 border-l-2 border-primary/45 pl-3 text-xs leading-relaxed text-foreground/55">Recovery path: {flow.branch}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="design-system" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading
              eyebrow="05 / Design system"
              title="Campus Blue: our UI kit and design tokens"
              description="We built a blue-and-white kit so every screen stays consistent. Colour, spacing, radius, and type values are Figma variables with CSS names that developers can export straight into code."
            />

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <StoryCard eyebrow="01 / Foundations" title="Primitives">
                Raw blue, gray, green, amber, and red palettes—kept out of designers' everyday pickers.
              </StoryCard>
              <StoryCard eyebrow="02 / Meaning" title="Semantic tokens">
                29 roles such as color/bg/surface and color/action/primary, each with Light and Dark modes.
              </StoryCard>
              <StoryCard eyebrow="03 / Rhythm" title="Dimensions">
                A 4px spacing scale, radius from sm to full, and shared icon and touch sizes.
              </StoryCard>
              <StoryCard eyebrow="04 / Voice" title="Typography">
                An Inter type scale with 11 text styles bound to variables.
              </StoryCard>
            </div>

            <div className="mt-8 rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4 sm:p-6" data-scroll-reveal="true">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase text-secondary">Semantic colour tokens</p>
                  <h3 className="mt-1 font-body text-xl font-semibold">One system, two modes</h3>
                </div>
                <div className="flex items-center gap-1 rounded-full border border-foreground/10 bg-background p-1" role="group" aria-label="Preview token colours in light or dark mode">
                  {(["light", "dark"] as const).map((mode) => (
                    <Button key={mode} type="button" size="sm" variant={tokenMode === mode ? "secondary" : "ghost"} aria-pressed={tokenMode === mode} onClick={() => setTokenMode(mode)} className="rounded-full capitalize">
                      {mode}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {tokenRows.map((token) => {
                  const color = tokenMode === "light" ? token.light : token.dark;
                  return (
                    <div key={token.name} className="flex items-center gap-3 rounded-md border border-foreground/10 bg-background/60 p-3">
                      <span aria-label={`${color} swatch`} className="size-9 shrink-0 rounded-md border border-foreground/15" style={{ backgroundColor: color }} />
                      <span className="min-w-0">
                        <span className="block truncate font-mono text-[11px] text-foreground/75">{token.name}</span>
                        <span className="mt-1 block font-mono text-[10px] text-foreground/45">{color}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_0.8fr]">
              <ArtifactFigure image={getImage("15-ui-kit-foundations.jpg")} onOpen={openImage} />
              <ArtifactFigure image={getImage("16-ui-kit-components-icons.jpg")} onOpen={openImage} imageClassName="max-h-[550px] object-contain bg-background/70" />
            </div>

            <div className="mt-8 grid gap-5 rounded-lg border border-secondary/20 bg-secondary/[0.035] p-4 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]" data-scroll-reveal="true">
              <div className="overflow-hidden rounded-md border border-foreground/10 bg-background">
                <div className="flex items-center justify-between border-b border-foreground/10 px-4 py-3">
                  <span className="font-mono text-xs text-foreground/55">tokens.css</span>
                  <Button type="button" size="sm" variant="ghost" onClick={() => void copyTokens()} className="h-8 gap-2 text-xs text-secondary">
                    {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy tokens"}
                  </Button>
                </div>
                <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-foreground/75"><code>{tokenCode}</code></pre>
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-mono text-xs uppercase text-secondary">Exportable to code</p>
                <p className="mt-3 leading-relaxed text-foreground/70">
                  In Figma Dev Mode, every layer shows its tokens as CSS variables. <span className="font-mono text-xs text-foreground/85">tokens.json</span> follows the W3C Design Tokens (DTCG) format for Style Dictionary or Tokens Studio; <span className="font-mono text-xs text-foreground/85">tokens.css</span> exposes the same variables with dark mode on <span className="font-mono text-xs text-secondary">[data-theme="dark"]</span>. The live prototype is styled only with these tokens.
                </p>
              </div>
            </div>
          </section>

          <section id="screens" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading
              eyebrow="06 / Final screens"
              title="17 screens, mobile first"
              description="Every screen is built from the kit's components with auto layout, and every value is linked to a variable."
            />

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Screen gallery view">
              {([
                ["mobile", "Mobile"],
                ["dark", "Dark mode"],
                ["desktop", "Desktop"],
              ] as const).map(([id, label]) => (
                <Button key={id} type="button" role="tab" aria-selected={screenTab === id} variant={screenTab === id ? "secondary" : "outline"} onClick={() => setScreenTab(id)} className="min-w-24">
                  {label}
                </Button>
              ))}
            </div>

            {screenTab === "dark" ? (
              <div className="mt-6 grid items-start gap-4 md:grid-cols-2">
                <ArtifactFigure image={getImage("30-mobile-home-dark.jpg")} onOpen={openImage} imageClassName="mx-auto aspect-[9/19] max-h-[580px] object-contain bg-background/70" />
                <ArtifactFigure image={getImage("21-mobile-home.jpg")} onOpen={openImage} imageClassName="mx-auto aspect-[9/19] max-h-[580px] object-contain bg-background/70" />
                <p className="md:col-span-2 rounded-lg border border-secondary/20 bg-secondary/[0.04] p-4 text-sm leading-relaxed text-foreground/70" data-scroll-reveal="true">
                  79.5% of surveyed students wanted dark mode. Because every colour is a semantic token, dark mode is a second variable mode—not a second set of screens.
                </p>
              </div>
            ) : (
              <div className={`mt-6 grid items-start gap-5 rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4 sm:p-6 ${screenTab === "mobile" ? "grid-cols-1" : "md:grid-cols-[minmax(0,1fr)_220px]"}`} data-scroll-reveal="true">
                <div className="min-w-0">
                  {currentScreen && (screenTab === "mobile" ? (
                    <figure className="mx-auto w-full max-w-[340px]" data-scroll-reveal="true">
                      <div className="overflow-hidden rounded-[2rem] border-[5px] border-foreground/25 bg-background p-2 shadow-2xl">
                        <div aria-hidden="true" className="flex h-5 items-center justify-center">
                          <span className="h-1 w-12 rounded-full bg-foreground/25" />
                        </div>
                        <ImageTrigger
                          image={currentScreen}
                          onOpen={openImage}
                          imageClassName="aspect-[9/19] rounded-[1.5rem] object-contain bg-background/70"
                        />
                      </div>
                    </figure>
                  ) : (
                    <ArtifactFigure
                      image={currentScreen}
                      onOpen={openImage}
                      imageClassName="aspect-[1.42] object-contain bg-background/70"
                    />
                  ))}
                </div>
                <div className={screenTab === "mobile" ? "flex flex-col items-center gap-4 text-center" : "flex flex-row items-center justify-between gap-3 md:flex-col md:items-stretch md:justify-start"}>
                  <div>
                    <p className="font-mono text-xs uppercase text-secondary">{screenTab === "mobile" ? "Mobile screens" : "Desktop screens"}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/70">{currentScreen?.caption}</p>
                    <p className="mt-3 font-mono text-xs text-foreground/40">{String(screenIndex + 1).padStart(2, "0")} / {String(activeScreenSet.length).padStart(2, "0")}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" size="icon" aria-label="Previous screen" onClick={() => setScreenIndex((index) => (index - 1 + activeScreenSet.length) % activeScreenSet.length)}>
                      <ChevronLeft size={17} />
                    </Button>
                    <Button type="button" variant="outline" size="icon" aria-label="Next screen" onClick={() => setScreenIndex((index) => (index + 1) % activeScreenSet.length)}>
                      <ChevronRight size={17} />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <ExternalLinkButton href="https://www.figma.com/design/3EdxdnAHRP0BdxJVnfWIBZ/Untitled?node-id=0-1&t=FQhqWmRtwnlcdeDS-1" variant="secondary">
                Open the Figma file <ExternalLink size={14} />
              </ExternalLinkButton>
            </div>
            <div className="mt-5 overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.025]" data-scroll-reveal="true">
              <iframe
                title="College ERP redesign Figma file"
                src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fdesign%2F3EdxdnAHRP0BdxJVnfWIBZ%2FUntitled%3Fnode-id%3D0-1%26t%3DFQhqWmRtwnlcdeDS-1"
                className="h-[420px] w-full sm:h-[600px]"
                loading="lazy"
                allowFullScreen
              />
              <div className="border-t border-foreground/10 px-4 py-3 text-sm text-foreground/55">
                If the preview does not load, <a className="text-secondary underline underline-offset-4" href="https://www.figma.com/design/3EdxdnAHRP0BdxJVnfWIBZ/Untitled?node-id=0-1&t=FQhqWmRtwnlcdeDS-1" target="_blank" rel="noopener noreferrer">open the Figma file in a new tab</a>.
              </div>
            </div>
          </section>

          <section id="prototype" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading
              eyebrow="07 / Prototype"
              title="A working front end you can try"
              description="A responsive web app built with our design tokens. It works on a phone and laptop, supports Light and Dark modes, and keeps its sample data in the browser."
            />
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-foreground/60">
                <span className="size-2 rounded-full bg-secondary" /> Live prototype
              </div>
              <ExternalLinkButton href="https://reliable-brioche-484a0e.netlify.app" variant="secondary">
                Open in new tab <ExternalLink size={14} />
              </ExternalLinkButton>
            </div>
            <div className="mx-auto w-full max-w-[420px] rounded-[28px] border border-foreground/15 bg-foreground/[0.045] p-2 shadow-2xl" data-scroll-reveal="true">
              <div className="overflow-hidden rounded-[21px] border border-foreground/10 bg-background">
                <iframe
                  title="Try the College ERP front-end prototype"
                  src="https://reliable-brioche-484a0e.netlify.app"
                  className="h-[680px] w-full sm:h-[740px]"
                  loading="lazy"
                  allow="clipboard-read; clipboard-write"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-lg border border-foreground/10 bg-foreground/[0.025] p-5 sm:p-6" data-scroll-reveal="true">
                <p className="font-mono text-xs uppercase text-secondary">Try these tasks</p>
                <ul className="mt-4 space-y-3">
                  {[
                    "Sign in with any password of 8+ characters; try a short one to see the error.",
                    "Upload any PDF on Assignments and get a submission receipt.",
                    "Pay the pending fee and watch the status change to Paid.",
                    "Raise a grievance and get a ticket number instantly.",
                    "Zoom the answer sheet, then Ask a doubt.",
                    "Search and filter Notices, then star one to save it.",
                    "Switch to Dark mode from the top bar or Profile.",
                  ].map((task) => (
                    <li key={task} className="flex gap-2.5 text-sm leading-relaxed text-foreground/70">
                      <Check size={15} className="mt-0.5 shrink-0 text-secondary" /> {task}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-foreground/10 bg-foreground/[0.025] p-5 sm:p-6" data-scroll-reveal="true">
                <p className="font-mono text-xs uppercase text-secondary">Built with</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["HTML", "CSS", "Vanilla JavaScript", "Campus Blue tokens", "Responsive", "Light/Dark", "Front end only · sample data"].map((chip) => (
                    <span key={chip} className="rounded-full border border-secondary/20 bg-secondary/[0.045] px-3 py-1.5 text-xs text-secondary">{chip}</span>
                  ))}
                </div>
                <div className="mt-6 border-t border-foreground/10 pt-5">
                  <p className="text-sm leading-relaxed text-foreground/60">
                    The prototype demonstrates the states and recovery paths—from a receipt after upload to a grievance tracker—not just the static screens.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="reflection" className="scroll-mt-32 border-b border-foreground/10 py-12 md:py-16">
            <SectionHeading eyebrow="08 / Reflection" title="What we learned, and what’s next" />
            <div className="grid gap-3 md:grid-cols-3">
              <StoryCard eyebrow="Measure trust" title="Look beyond task completion">
                Track repeat submissions, grievance follow-ups, time to find attendance under 10 seconds, and SUS scores before and after.
              </StoryCard>
              <StoryCard eyebrow="Test with students" title="Validate the high-stakes flows">
                Run moderated usability tests with 5–8 students across years, focused on the four most consequential tasks.
              </StoryCard>
              <StoryCard eyebrow="Work with admins" title="Make status data dependable">
                Receipts and “last updated” dates need back-office data, so we would co-design those states with exam-cell and accounts staff.
              </StoryCard>
            </div>
          </section>

          <section id="links" className="scroll-mt-32 py-12 md:py-16">
            <SectionHeading eyebrow="09 / Project links" title="Explore the work" description="The prototype, source design, and supporting research behind the case study." />
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <ProjectLinkCard icon={<Play size={17} />} title="Live prototype (front end)" description="Working, responsive web app of the redesigned ERP" href="https://reliable-brioche-484a0e.netlify.app" />
              <ProjectLinkCard icon={<Layers3 size={17} />} title="Figma file" description="Final screens, UI kit, and variables" href="https://www.figma.com/design/3EdxdnAHRP0BdxJVnfWIBZ/Untitled?node-id=0-1&t=FQhqWmRtwnlcdeDS-1" />
              <ProjectLinkCard icon={<Smartphone size={17} />} title="Cultural probe kit" description="Inside My ERP World — the seven-probe digital kit" href="https://erp-probe-kit.netlify.app/" />
              <ProjectLinkCard icon={<FileText size={17} />} title="Full case study · group version" description="The complete process journey as a web page" href="https://claude.ai/artifact/FdNAmvppqJVKxWBqXxHoqj" />
              <ProjectLinkCard icon={<ClipboardCheck size={17} />} title="Probe findings report" description="Synthesis of probe responses with charts" href="https://claude.ai/artifact/PPRepQwmVZ3fyKFtHGe2Hh" />
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-foreground/10 bg-foreground/[0.02]">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-mono text-xs text-foreground/45">© {new Date().getFullYear()} Sakshi Codes · College ERP Redesign</p>
          <Button asChild variant="ghost" size="sm" className="w-fit text-foreground/65 hover:text-secondary">
            <Link to="/#projects"><ArrowLeft size={14} /> Back to projects</Link>
          </Button>
        </div>
      </footer>

      <Dialog open={lightboxIndex !== null} onOpenChange={(open) => { if (!open) setLightboxIndex(null); }}>
        <DialogContent className="max-h-[96vh] max-w-[96vw] border-foreground/15 bg-background/95 p-3 sm:max-w-6xl sm:p-4">
          <DialogTitle className="sr-only">{currentLightboxImage?.caption ?? "Case study image"}</DialogTitle>
          <DialogDescription className="sr-only">Use the left and right arrow keys to browse case study images. Press Escape to close.</DialogDescription>
          {currentLightboxImage && (
            <div className="flex max-h-[88vh] flex-col items-center justify-center gap-3">
              <div className="flex w-full items-center justify-between gap-3 pr-7">
                <p className="min-w-0 truncate text-sm text-foreground/65">{currentLightboxImage.caption}</p>
                <span className="shrink-0 font-mono text-xs text-foreground/40">{String((lightboxIndex ?? 0) + 1).padStart(2, "0")} / {String(imageCatalog.length).padStart(2, "0")}</span>
              </div>
              <div className="flex min-h-0 w-full flex-1 items-center justify-center gap-2">
                <Button type="button" variant="outline" size="icon" aria-label="Previous image" onClick={() => setLightboxIndex((index) => index === null ? null : (index - 1 + imageCatalog.length) % imageCatalog.length)} className="shrink-0">
                  <ChevronLeft size={19} />
                </Button>
                <img
                  src={getErpCaseStudyImage(currentLightboxImage.filename)}
                  alt={currentLightboxImage.caption}
                  className="max-h-[78vh] max-w-[calc(96vw-100px)] object-contain"
                />
                <Button type="button" variant="outline" size="icon" aria-label="Next image" onClick={() => setLightboxIndex((index) => index === null ? null : (index + 1) % imageCatalog.length)} className="shrink-0">
                  <ChevronRight size={19} />
                </Button>
              </div>
              <p className="font-mono text-[10px] uppercase text-foreground/35">← / → to browse · Esc to close</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function InfoCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4" data-scroll-reveal="true">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase text-secondary">{icon}{title}</div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/65">{children}</p>
    </div>
  );
}

function StoryCard({
  eyebrow,
  title,
  children,
  accent = "border-foreground/10",
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <article className={`rounded-lg border ${accent} bg-foreground/[0.025] p-4 sm:p-5`} data-scroll-reveal="true">
      <p className="font-mono text-[10px] uppercase text-foreground/45">{eyebrow}</p>
      <h3 className="mt-2 font-body text-lg font-semibold leading-snug text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground/65">{children}</p>
    </article>
  );
}

function ProjectLinkCard({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-0 gap-4 rounded-lg border border-foreground/10 bg-foreground/[0.025] p-4 transition-colors hover:border-secondary/30 hover:bg-secondary/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      data-scroll-reveal="true"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-secondary/20 bg-secondary/[0.07] text-secondary">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-semibold text-foreground">{title}<ExternalLink size={13} className="shrink-0 text-foreground/35 transition-colors group-hover:text-secondary" /></span>
        <span className="mt-1 block text-sm leading-relaxed text-foreground/60">{description}</span>
        <span className="mt-3 block break-all font-mono text-[10px] leading-relaxed text-secondary/75">{href}</span>
      </span>
    </a>
  );
}