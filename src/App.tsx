import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import "./App.css";

/* ---------- content ---------- */
const LINKEDIN_URL = "https://www.linkedin.com/in/pandimeena-ramasamy-02a255231/";
const ROLES = ["Front-End Developer", "React JS Developer", "Next.js Developer", "TypeScript Enthusiast"];

const STATS = [
  { value: 30, suffix: "%", label: "less duplicated code" },
  { value: 25, suffix: "%", label: "faster page loads" },
  { value: 40, suffix: "%", label: "fewer reported bugs" },
  { value: 20, suffix: "+", label: "features shipped" },
];

const JOBS = [
  "Built reusable React components, cutting code duplication by 30%.",
  "Designed Redux and Redux-Saga state flows across 10+ feature modules.",
  "Removed needless re-renders and improved page load time by 25%.",
  "Traced production and staging issues to root cause, reducing bugs by 40%.",
  "Connected 15+ screens to REST APIs with Axios, handling responses, errors and loading states.",
  "Owned 20+ features end to end: code reviews, testing and deployments.",
];

const PROJECTS = [
  {
    title: "Customer Food Ordering App",
    tag: "Live order tracking",
    desc: "Browse food, manage the cart, pay and track every order in real time.",
    url: "", // TODO: add project link
  },
  {
    title: "Merchant Management Portal",
    tag: "Menu control",
    desc: "Merchants manage restaurant menus, items and customizations with live API sync.",
    url: "", // TODO: add project link
  },
  {
    title: "Make Reservation",
    tag: "Table booking",
    desc: "Online restaurant table booking with a responsive UI and live reservation status.",
    url: "", // TODO: add project link
  },
  {
    title: "Job Portal",
    tag: "Job search & hiring",
    desc: "Search and filter jobs, apply and track status; employers post jobs and manage applicants.",
    url: "", // TODO: add project link
  },
  {
    title: "Maghil Menu Mobile App",
    tag: "Table-side ordering",
    desc: "Mobile menu app with table-side ordering, plus direct pickup and dine-in orders.",
    url: "", // TODO: add project link
  },
];

const SKILLS = [
  "React JS", "Next.js", "TypeScript", "JavaScript ES6+", "Redux", "Redux-Saga", "React Native", "Tailwind CSS",
  "HTML5", "CSS3", "SCSS", "Axios", "REST APIs", "Git", "GitHub", "Debugging", "Performance Optimization",
];

/* ---------- hooks & helpers ---------- */
function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.15);
  return (
    <div ref={ref} className={`reveal ${seen ? "in" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1100);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI(i + 1);
          }
        }
      },
      del ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

/* ---------- hero: developer code card ---------- */
function CodeCard() {
  return (
    <div className="ticket code-card" aria-label="Developer profile code card">
      <div className="code-dots"><i /><i /><i /></div>
      <pre>
        <code>
          <span className="k">const</span> <span className="v">developer</span> = {"{"}{"\n"}
          {"  "}name: <span className="s">"Pandimeena R"</span>,{"\n"}
          {"  "}role: <span className="s">"Front-End Developer"</span>,{"\n"}
          {"  "}experience: <span className="s">"3 years"</span>,{"\n"}
          {"  "}stack: [<span className="s">"React"</span>, <span className="s">"Next.js"</span>,{"\n"}
          {"    "}<span className="s">"TypeScript"</span>, <span className="s">"Redux"</span>],{"\n"}
          {"  "}available: <span className="k">true</span>{"\n"}
          {"}"};
        </code>
      </pre>
    </div>
  );
}

/* ---------- project card with tilt + expand ---------- */
function ProjectCard({ p }: { p: (typeof PROJECTS)[number] }) {
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
  };
  const leave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <article className="card" onMouseMove={move} onMouseLeave={leave}>
      <span className="chip">{p.tag}</span>
      <h3>{p.title}</h3>
      <p className="desc">{p.desc}</p>
      {p.url ? (
        <a className="card-link" href={p.url} target="_blank" rel="noreferrer">Preview →</a>
      ) : (
        <span className="card-link off" aria-disabled="true">Preview link coming soon</span>
      )}
    </article>
  );
}

/* ---------- app ---------- */
export default function App() {
  const role = useTyping(ROLES);
  return (
    <>
      <div className="blob b1" /><div className="blob b2" />
      <nav>
        <a href="#top" className="logo">Pandimeena R</a>
        <div>
          <a href="#work">Work</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </div>
      </nav>

      <header id="top" className="hero">
        <div>
          <h1 className="name">
            {"Pandimeena R".split("").map((c, i) => (
              <span key={i} style={{ animationDelay: `${i * 55}ms` }}>{c === " " ? "\u00A0" : c}</span>
            ))}
          </h1>
          <p className="role">{role}<b className="caret" /></p>
          <p className="lead">
            3 years of work experience building fast, responsive web apps with React, Next.js, TypeScript and modern JavaScript. I write clean, reusable code and ship on time.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">View my work</a>
            <a className="btn" href="mailto:meena2208nirai@gmail.com">Email me</a>
          </div>
        </div>
        <CodeCard />
      </header>

      <section className="stats">
        {STATS.map((s) => (
          <Reveal key={s.label}>
            <strong><Counter value={s.value} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </section>

      <section id="work">
        <Reveal><h2>Experience</h2></Reveal>
        <Reveal>
          <div className="job">
            <h3>Front-End Developer, Brisque</h3>
            <p className="meta">July 2024 to present · Customer Food Ordering Web Application</p>
            <ul>{JOBS.map((j) => <li key={j}>{j}</li>)}</ul>
          </div>
        </Reveal>
      </section>

      <section id="projects">
        <Reveal><h2>Projects</h2></Reveal>
        <div className="grid">
          {PROJECTS.map((p, i) => <Reveal key={p.title} delay={i * 120}><ProjectCard p={p} /></Reveal>)}
        </div>
      </section>

      <section id="skills">
        <Reveal><h2>Skills</h2></Reveal>
        <div className="marquee"><div className="lane">{[...SKILLS, ...SKILLS].map((s, i) => <span key={i}>{s}</span>)}</div></div>
        <div className="marquee rev"><div className="lane">{[...SKILLS, ...SKILLS].reverse().map((s, i) => <span key={i}>{s}</span>)}</div></div>
      </section>

      <section className="two">
        <Reveal>
          <h2>Education</h2>
          <p><b>B.E. Computer Science and Engineering</b><br />Velammal College of Engineering and Technology, Madurai<br />January 2024</p>
        </Reveal>
        <Reveal delay={120}>
          <h2>Recognition</h2>
          <p>Excellence Award for timely project delivery. Recognized for teamwork and collaboration on successful features.</p>
          <p className="meta">Languages: English, Tamil</p>
        </Reveal>
      </section>

      <footer id="contact">
        <Reveal>
          <h2 className="big">Let's build something together.</h2>
          <div className="actions">
            <a className="btn primary" href="mailto:meena2208nirai@gmail.com">meena2208nirai@gmail.com</a>
            <a className="btn" href="tel:+918610133329">8610133329</a>
            <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <p className="meta">Rajapalayam, Virudhunagar, Tamil Nadu</p>
        </Reveal>
      </footer>
    </>
  );
}
