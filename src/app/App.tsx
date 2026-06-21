import { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  MapPin,
  Download,
  ExternalLink,
  Code,
  Database,
  Brain,
  Globe,
  Monitor,
  Users,
  Award,
  BookOpen,
  ChevronUp,
  ArrowRight,
  Star,
  BarChart,
  Layers,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Inicio", href: "inicio" },
  { label: "Sobre mí", href: "sobre-mi" },
  { label: "Habilidades", href: "habilidades" },
  { label: "Proyectos", href: "proyectos" },
  { label: "Experiencia", href: "experiencia" },
  { label: "Contacto", href: "contacto" },
];

const SKILLS = [
  {
    title: "Data & AI",
    color: "#3F6BA5",
    icon: Brain,
    chips: ["Python", "Análisis de datos", "IA aplicada", "Automatización"],
  },
  {
    title: "Web Development",
    color: "#4A8A7A",
    icon: Globe,
    chips: ["React", "JavaScript", "TypeScript", "HTML/CSS", "Firebase"],
  },
  {
    title: "Databases & Cloud",
    color: "#C9A0C0",
    icon: Database,
    chips: ["PostgreSQL", "Firebase", "Firestore", "SQL", "Gestión de información"],
  },
  {
    title: "IT Support",
    color: "#D89AB8",
    icon: Monitor,
    chips: ["Soporte técnico", "Configuración de equipos", "Redes básicas", "Mantenimiento"],
  },
  {
    title: "Office & Tools",
    color: "#E8A598",
    icon: Layers,
    chips: ["Git", "GitHub", "VS Code", "Excel", "PowerPoint"],
  },
  {
    title: "Soft Skills",
    color: "#1E3A5F",
    icon: Users,
    chips: ["Organización", "Responsabilidad", "Resolución de problemas", "Comunicación", "Trabajo en equipo"],
  },
];

const PROJECTS = [
  {
    title: "CV TCA Builder",
    category: "Herramienta de software",
    description:
      "Herramienta para creación de CV con estructura clara, presentación profesional y organización de información académica/laboral.",
    tags: ["Web App", "CV", "React/Firebase"],
    featured: true,
    color: "#3F6BA5",
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=480&fit=crop&auto=format",
    demoUrl: "https://cv-tca-builder.vercel.app/",
    codeUrl: "https://github.com/ArianneRios/CV_TCA_builder",
  },
  {
    title: "UMSA Cloud Storage Demo",
    category: "Proyecto académico",
    description:
      "Aplicación web para carga, organización y visualización de archivos académicos en la nube.",
    tags: ["Cloud Storage", "TypeScript", "Firebase"],
    featured: false,
    color: "#4A8A7A",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=480&fit=crop&auto=format",
    demoUrl: "https://umsa-cloud-storage-demo.vercel.app/",
    codeUrl: "https://github.com/ArianneRios/UMSA-Cloud-Storage-Demo",
  },
  {
    title: "Pastelería E-commerce",
    category: "Proyecto Frontend",
    description:
      "Aplicación web e-commerce con catálogo, carrito y enfoque en experiencia de usuario.",
    tags: ["React", "Firebase", "Firestore"],
    featured: false,
    color: "#D89AB8",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=480&fit=crop&auto=format",
    demoUrl: "",
    codeUrl: "https://github.com/ArianneRios/react-Arinee",
  },
];

const EXPERIENCE = [
  {
    role: "Data Analyst",
    company: "Research Coordination Team, Faculty of Social Sciences – UMSA",
    period: "Jun 2026 - Presente",
    description:
      "Apoyo en limpieza, análisis y organización de datos para actividades de investigación académica.",
    tags: ["Research Data", "Cleaning", "Analysis"],
    color: "#3F6BA5",
  },
  {
    role: "Asistente de IT",
    company: "Consultora TCA · La Paz, Bolivia",
    period: "Experiencia",
    description:
      "Soporte técnico, mantenimiento de equipos, apoyo en redes y resolución de incidencias.",
    tags: ["IT Support", "Redes", "Hardware/Software"],
    color: "#4A8A7A",
  },
  {
    role: "Practicante / Desarrollo Web Full Stack",
    company: "The Consulting Academic (TCA) – Área IT",
    period: "Práctica",
    description:
      "Apoyo en desarrollo de aplicaciones web y tareas funcionales relacionadas con front-end y herramientas digitales.",
    tags: ["Angular", "PHP", "PostgreSQL"],
    color: "#C9A0C0",
  },
];

const EDUCATION = [
  {
    title: "Informática",
    subtitle: "Mención en Ciencia de Datos e Inteligencia Artificial",
    institution: "Universidad Mayor de San Andrés (UMSA) · La Paz, Bolivia",
    period: "2023",
    periodLabel: "2023 - Actualidad",
    description:
      "Carrera de Informática con mención en Ciencia de Datos e Inteligencia Artificial.",
    tags: ["Ciencia de Datos", "Inteligencia Artificial", "Informática"],
    icon: BookOpen,
    color: "#3F6BA5",
  },
  {
    title: "Bachiller en Humanidades",
    subtitle: "Educación Secundaria",
    institution: "Colegio Boliviano Alemán Ave María · La Paz, Bolivia",
    period: "Bachiller",
    periodLabel: "Bachiller",
    description:
      "Formación secundaria general concluyendo con el título de Bachiller en Humanidades.",
    tags: ["Bachiller", "Humanidades"],
    icon: Award,
    color: "#4A8A7A",
  },
];

const ACHIEVEMENTS = [
  {
    title: "Certificaciones destacadas",
    icon: Award,
    color: "#3F6BA5",
    items: [
      "Frontend Web Development Certificate | K-Lab Bolivia",
      "Ciberseguridad | American Spaces, CBA Sucre, Wasi Space y Embajada de EE.UU.",
      "Global HackAtom | ROSATOM",
    ],
  },
  {
    title: "Liderazgo & Voluntariado",
    icon: Users,
    color: "#4A8A7A",
    items: [
      "Directora de Proyectos Área IT | Rotaract La Paz Sur",
      "Miembro activo de Rotaract La Paz Sur",
      "Voluntaria STEM | WASI SPACE",
      "The Supply Chain Project",
    ],
  },
  {
    title: "Cursos & Formación",
    icon: BookOpen,
    color: "#C9A0C0",
    items: [
      "Robótica | AGETIC",
      "Inteligencia Artificial V1 | AGETIC",
      "Arduino: Brazo Robótico | K-LAB Bolivia",
      "Gestión de Proyectos",
      "Word y Excel | UMSA",
    ],
  },
  {
    title: "Idiomas",
    icon: Globe,
    color: "#D89AB8",
    items: [
      "Español: Nativo",
      "Inglés: Intermedio",
      "Alemán: Intermedio",
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function SectionHeader({
  label,
  title,
  accent,
}: {
  label: string;
  title: string;
  accent: string;
}) {
  const parts = title.split(accent);
  return (
    <div className="text-center mb-16">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="h-px w-10 bg-[#C9A0C0]/50" />
        <span className="text-[11px] font-bold tracking-[0.25em] text-[#3F6BA5] uppercase">
          {label}
        </span>
        <div className="h-px w-10 bg-[#C9A0C0]/50" />
      </div>
      <h2 className="text-4xl lg:text-5xl font-bold text-[#2D2D3A] leading-tight">
        {parts[0]}
        <span className="bg-gradient-to-r from-[#3F6BA5] via-[#5A7DB5] to-[#C9A0C0] bg-clip-text text-transparent">
          {accent}
        </span>
        {parts[1]}
      </h2>
    </div>
  );
}

// hex -> rgba helper
function rgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [hoveredExp, setHoveredExp] = useState<number | null>(null);
  const [hoveredAchieve, setHoveredAchieve] = useState<number | null>(null);
  const [hoveredContact, setHoveredContact] = useState<number | null>(null);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sectionIds = NAV_LINKS.map((l) => l.href);
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      alert("Por favor, completa todos los campos.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Por favor, introduce un correo electrónico válido.");
      return;
    }
    const mailtoLink = `mailto:rillari08.17l@gmail.com?subject=Contacto%20desde%20Portafolio%20-%20${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0D%0A%0D%0AEmail%20de%20contacto:%20${encodeURIComponent(form.email)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div
      className="min-h-screen text-[#2D2D3A] overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        .pulse-ring::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid currentColor;
          animation: pulse-ring 2s ease-out infinite;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(63,107,165,0.25); border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(63,107,165,0.45); }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"
          }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div
            className={`flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-500 ${scrolled
              ? "bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(30,58,95,0.08)] border border-[#E8E4F0]/80"
              : "bg-white/40 backdrop-blur-md border border-white/40 shadow-[0_4px_20px_rgba(30,58,95,0.02)]"
              }`}
          >
            <button onClick={() => scrollTo("inicio")} className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1E3A5F] to-[#3F6BA5] flex items-center justify-center text-white text-sm font-bold shadow-md shadow-[#1E3A5F]/20 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                AR
              </div>
              <span className="font-bold text-[#2D2D3A] text-sm hidden sm:block tracking-tight group-hover:text-[#1E3A5F] transition-colors duration-300">
                Arianne Ríos
              </span>
            </button>

            <div className="hidden md:flex items-center gap-1 bg-[#2D2D3A]/5 p-1 rounded-xl">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className={`relative px-3.5 py-1.5 text-[13px] font-semibold rounded-lg transition-all duration-300 ${active === href
                    ? "text-[#1E3A5F] bg-white shadow-sm shadow-[#1E3A5F]/5"
                    : "text-[#2D2D3A]/60 hover:text-[#2D2D3A] hover:bg-white/30"
                    }`}
                >
                  {label}
                  {active === href && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[#C9A0C0]" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/CV_Arianne_Rios_LlanosHV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold rounded-xl hover:bg-[#3F6BA5] hover:shadow-lg hover:shadow-[#3F6BA5]/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-sm cursor-pointer"
              >
                <Download size={13} />
                Descargar CV
              </a>
              <button
                className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[#E8E4F0] bg-white/80 hover:bg-white transition-colors duration-200 cursor-pointer"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menú"
              >
                <span className={`w-4 h-0.5 bg-[#2D2D3A] transition-transform duration-300 rounded-full ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`w-4 h-0.5 bg-[#2D2D3A] transition-opacity duration-300 rounded-full ${mobileOpen ? "opacity-0" : ""}`} />
                <span className={`w-4 h-0.5 bg-[#2D2D3A] transition-transform duration-300 rounded-full ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="mt-2 bg-white/95 backdrop-blur-xl rounded-2xl border border-[#E8E4F0] shadow-2xl p-4 flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className={`text-left px-4 py-3 text-sm rounded-xl transition-all duration-200 font-semibold cursor-pointer ${active === href ? "bg-[#F0EEF5] text-[#1E3A5F]" : "text-[#2D2D3A]/70 hover:bg-[#F8F7F5]"
                    }`}
                >
                  {label}
                </button>
              ))}
              <a
                href="/CV_Arianne_Rios_LlanosHV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-[#1E3A5F] text-white text-sm font-semibold rounded-xl hover:bg-[#3F6BA5] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <Download size={14} />
                Descargar CV
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A3355 0%, #1E3A5F 45%, #243F70 100%)" }}
      >
        {/* Grilla tecnológica y marca de agua de circuitos */}
        <div className="absolute inset-0 tech-grid-visible opacity-40 md:opacity-60 pointer-events-none" />
        <div className="absolute inset-0 circuit-pattern opacity-10 md:opacity-20 pointer-events-none" />

        {/* Orbes de luz animados - Optimizados en móvil */}
        <div className="absolute top-1/4 left-1/4 w-[280px] h-[280px] md:w-[500px] md:h-[500px] rounded-full bg-[#3F6BA5]/12 blur-[80px] md:blur-[120px] pointer-events-none animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[220px] h-[220px] md:w-[350px] md:h-[350px] rounded-full bg-[#C9A0C0]/10 blur-[70px] md:blur-[95px] pointer-events-none animate-float-slow-reverse" />
        <div className="absolute top-1/2 right-1/3 w-[150px] h-[150px] md:w-[220px] md:h-[220px] rounded-full bg-[#D89AB8]/8 blur-[60px] md:blur-[80px] pointer-events-none animate-pulse-soft" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 w-full z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="flex flex-wrap gap-2 mb-8">
                {["Data Science", "Inteligencia Artificial", "React", "Firebase", "Soporte IT"].map((chip) => (
                  <span key={chip} className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/10 text-white/75 border border-white/20 backdrop-blur-sm tracking-wide">
                    {chip}
                  </span>
                ))}
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5">
                Hola, soy
                <br />
                <span className="bg-gradient-to-r from-[#C9A0C0] via-[#D89AB8] to-[#E8A598] bg-clip-text text-transparent">
                  Arianne Ríos Llanos
                </span>
              </h1>
              <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
                Desarrollo soluciones digitales con enfoque en análisis de datos, desarrollo web y tecnología aplicada a problemas reales.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  onClick={() => scrollTo("proyectos")}
                  className="flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl hover:opacity-90 active:scale-[0.98] transition-all shadow-xl text-sm cursor-pointer"
                  style={{ background: "linear-gradient(135deg, #C9A0C0, #D89AB8)", boxShadow: "0 8px 30px rgba(201,160,192,0.35)" }}
                >
                  Ver proyectos <ArrowRight size={15} />
                </button>
                <button
                  onClick={() => scrollTo("contacto")}
                  className="flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl border border-white/25 hover:bg-white/15 active:scale-[0.98] transition-all backdrop-blur-sm text-sm cursor-pointer"
                >
                  Contactarme
                </button>
              </div>
              <div className="flex items-center gap-2">
                {[
                  { icon: Github, href: "https://github.com/ArianneRios", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/arianne-rios-llanos-032462305", label: "LinkedIn" },
                  { icon: Instagram, href: "https://www.instagram.com/_arianll_?igsh=bnB4bzFycWtjdnk3", label: "Instagram" },
                  { icon: Mail, href: "mailto:rillari08.17l@gmail.com", label: "Email" }
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white/55 hover:text-white hover:bg-white/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              {/* Halos de luz de fondo para dar volumen al panel */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-[#3F6BA5]/15 via-[#C9A0C0]/12 to-[#D89AB8]/8 rounded-[40px] blur-2xl pointer-events-none opacity-80 animate-pulse-soft" />

              <div className="relative bg-white/[0.06] backdrop-blur-2xl border border-white/[0.12] rounded-3xl p-6 shadow-2xl shadow-[#1E3A5F]/20 hover:border-white/[0.22] hover:bg-white/[0.08] transition-all duration-500 hover:scale-[1.015] cursor-default">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#C9A0C0]" />
                    <span className="text-white/45 text-[11px] font-mono tracking-wider">portfolio.arianne.dev</span>
                  </div>
                  <div className="flex gap-1.5">
                    {["bg-red-400/40", "bg-yellow-400/40", "bg-green-400/40"].map((c, i) => (
                      <div key={i} className={`w-2.5 h-2.5 rounded-full ${c}`} />
                    ))}
                  </div>
                </div>
                <div className="mb-5">
                  <div className="text-white/35 text-[10px] mb-2.5 font-mono tracking-widest uppercase">Skills overview · 2026</div>
                  <div className="flex items-end gap-2 h-24">
                    {[
                      { h: 82, label: "Python", color: "#3F6BA5" },
                      { h: 90, label: "React", color: "#C9A0C0" },
                      { h: 75, label: "Bases Datos", color: "#4A8A7A" },
                      { h: 80, label: "IA/Data", color: "#D89AB8" },
                      { h: 70, label: "Firebase", color: "#E8A598" },
                      { h: 85, label: "Git", color: "#3F6BA5" },
                    ].map(({ h, label, color }, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full rounded-t-md" style={{ height: `${h}%`, background: `linear-gradient(to top, ${color}cc, ${color}55)` }} />
                        <span className="text-white/30 text-[8px] font-mono text-center truncate w-full">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[{ label: "Proyectos", value: "3" }, { label: "Skills", value: "30+" }, { label: "Ubicación", value: "BOL" }].map(({ label, value }) => (
                    <div key={label} className="bg-white/[0.07] rounded-xl p-3 text-center border border-white/[0.08]">
                      <div className="text-white text-xl font-bold">{value}</div>
                      <div className="text-white/35 text-[10px] mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Python", "React", "SQL", "TensorFlow", "Firebase", "Git"].map((t) => (
                    <span key={t} className="px-2.5 py-1 text-[11px] bg-white/[0.08] text-white/60 rounded-lg border border-white/[0.1] font-mono">{t}</span>
                  ))}
                </div>
              </div>
              <div className="absolute -top-5 -right-4 bg-white/[0.08] backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 shadow-2xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-2"><Brain size={14} className="text-[#C9A0C0]" /><span className="text-white text-sm font-semibold">Data & AI</span></div>
                <div className="text-white/40 text-[11px] mt-0.5">Machine Learning · NLP</div>
              </div>
              <div className="absolute -bottom-5 -left-4 bg-white/[0.08] backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 shadow-2xl hover:translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-2"><MapPin size={13} className="text-[#D89AB8]" /><span className="text-white text-sm font-semibold">La Paz, Bolivia</span></div>
                <div className="text-white/40 text-[11px] mt-0.5">Disponible para prácticas</div>
              </div>
              <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-white/[0.08] backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 shadow-2xl hover:translate-x-1 transition-all duration-300">
                <div className="text-white text-sm font-semibold">React · Firebase</div>
                <div className="text-white/40 text-[11px] mt-0.5">Web Dev</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 z-10 pointer-events-none">
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ── SOBRE MÍ ── */}
      <section
        id="sobre-mi"
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #F8F7F5 0%, #F5F1FA 50%, #F0EEF5 100%)" }}
      >
        {/* Texturas de puntos y marca de agua tecnológica muy sutil */}
        <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />
        <div className="absolute inset-0 circuit-pattern opacity-[0.06] md:opacity-[0.09] pointer-events-none" />

        {/* Velo lila/rosado muy suave y orbes decorativos */}
        <div className="absolute top-12 left-10 w-[220px] h-[220px] md:w-[350px] md:h-[350px] rounded-full bg-[#D89AB8]/6 blur-[60px] md:blur-[80px] pointer-events-none animate-float-slow" />
        <div className="absolute bottom-12 right-10 w-[180px] h-[180px] md:w-[300px] md:h-[300px] rounded-full bg-[#C9A0C0]/8 blur-[50px] md:blur-[70px] pointer-events-none animate-float-slow-reverse" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 z-10">
          <SectionHeader label="Sobre mí" title="Tecnología con propósito" accent="propósito" />
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              {/* Resplandor decorativo detrás de la imagen */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#D89AB8]/12 to-[#C9A0C0]/12 rounded-[32px] blur-xl pointer-events-none opacity-80 animate-pulse-soft" />

              <div className="relative aspect-square max-w-sm mx-auto rounded-3xl overflow-hidden border border-white/60 shadow-2xl shadow-[#1E3A5F]/5 bg-[#E8E4F0] z-10">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop&auto=format"
                  alt="Arianne Ríos — desarrolladora de software"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F]/10 to-[#C9A0C0]/10" />
              </div>
              <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-[0_8px_30px_rgba(30,58,95,0.06)] border border-[#E8E4F0]/80 hover:-translate-y-1 transition-all duration-300 z-20">
                <div className="text-3xl font-bold text-[#1E3A5F]">3+</div>
                <div className="text-xs text-[#2D2D3A]/45 mt-0.5 font-medium">Años estudiando</div>
              </div>
              <div className="absolute -top-5 -left-3 sm:-left-5 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-[0_8px_30px_rgba(30,58,95,0.06)] border border-[#E8E4F0]/80 hover:translate-y-1 transition-all duration-300 z-20">
                <div className="text-3xl font-bold text-[#C9A0C0]">15+</div>
                <div className="text-xs text-[#2D2D3A]/45 mt-0.5 font-medium">Skills técnicas</div>
              </div>
            </div>
            <div>
              <p className="text-[#2D2D3A]/70 text-lg leading-relaxed mb-5">
                Soy <strong className="text-[#1E3A5F] font-semibold">Arianne Ríos Llanos</strong>, estudiante de Informática con mención en Ciencia de Datos e Inteligencia Artificial en la Universidad Mayor de San Andrés (UMSA). Cuento con experiencia en soporte técnico, capacitación tecnológica, desarrollo web y participación en proyectos académicos y tecnológicos.
              </p>
              <p className="text-[#2D2D3A]/55 leading-relaxed mb-10 text-[15px]">
                Me considero una persona responsable, organizada y orientada al análisis, el trabajo en equipo y la construcción de soluciones digitales aplicables a problemas reales, con un especial interés en el sector financiero y el desarrollo tecnológico.
              </p>

              <div className="relative">
                {/* Luz difusa detrás de las cards pequeñas */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[#3F6BA5]/5 via-[#C9A0C0]/5 to-transparent rounded-2xl blur-xl pointer-events-none opacity-80 animate-pulse-soft" />

                <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-3 z-10">
                  {[
                    { label: "Desarrollo Web", icon: Globe, color: "#4A8A7A" },
                    { label: "Data Science", icon: BarChart, color: "#3F6BA5" },
                    { label: "Inteligencia Artificial", icon: Brain, color: "#C9A0C0" },
                    { label: "Bases de Datos", icon: Database, color: "#D89AB8" },
                    { label: "Soporte IT", icon: Monitor, color: "#E8A598" },
                  ].map(({ label, icon: Icon, color }) => (
                    <div
                      key={label}
                      className="group bg-white/95 rounded-xl p-3.5 border border-transparent shadow-[0_2px_12px_rgba(30,58,95,0.02)] hover:shadow-[0_8px_24px_rgba(30,58,95,0.06)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-default"
                      style={{ borderColor: rgba(color, 0.18) }}
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110" style={{ backgroundColor: `${color}18` }}>
                        <Icon size={16} style={{ color }} />
                      </div>
                      <div className="text-[13px] font-semibold text-[#2D2D3A]">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ── HABILIDADES — Premium upgrade
      ══════════════════════════════════════════════════════ */}
      <section id="habilidades" className="py-28 lg:py-36 relative overflow-hidden">
        {/* Layered background */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, #E9EBF5 0%, #EDF0F8 45%, #E8E4F2 100%)" }}
        />

        {/* Grilla y marca de agua de circuitos */}
        <div className="absolute inset-0 tech-grid-dark opacity-40 md:opacity-60 pointer-events-none" />
        <div className="absolute inset-0 circuit-pattern opacity-[0.07] md:opacity-[0.12] pointer-events-none" />

        {/* Ambient slow floating orbs - Scaled and blurred for premium feeling */}
        <div
          className="absolute top-0 left-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full pointer-events-none animate-float-slow"
          style={{ background: "radial-gradient(circle, rgba(63,107,165,0.1) 0%, transparent 65%)", filter: "blur(60px)", transform: "translate(-15%, -15%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-[250px] h-[250px] md:w-[500px] md:h-[500px] rounded-full pointer-events-none animate-float-slow-reverse"
          style={{ background: "radial-gradient(circle, rgba(201,160,192,0.12) 0%, transparent 65%)", filter: "blur(50px)", transform: "translate(15%, 15%)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-[350px] h-[250px] md:w-[500px] md:h-[350px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-pulse-soft"
          style={{ background: "radial-gradient(ellipse, rgba(74,138,122,0.06) 0%, transparent 70%)", filter: "blur(50px)" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 z-10">
          <SectionHeader label="Habilidades" title="Habilidades técnicas" accent="técnicas" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS.map(({ title, color, icon: Icon, chips }, idx) => {
              const isHovered = hoveredSkill === idx;
              return (
                <div
                  key={title}
                  className="relative bg-white/95 rounded-2xl p-6 cursor-default border border-[#1E3A5F]/5 z-10"
                  style={{
                    borderTop: `3px solid ${color}`,
                    boxShadow: isHovered
                      ? `0 24px 60px ${rgba(color, 0.16)}, 0 8px 24px rgba(0,0,0,0.06), 0 0 16px ${rgba(color, 0.35)}, 0 0 0 1px ${rgba(color, 0.08)}`
                      : "0 4px 20px rgba(30,58,95,0.03), 0 1px 4px rgba(30,58,95,0.02)",
                    transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  onMouseEnter={() => setHoveredSkill(idx)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  {/* Ambient glow behind card on hover */}
                  {isHovered && (
                    <div
                      className="absolute -inset-6 rounded-3xl pointer-events-none"
                      style={{
                        background: `radial-gradient(ellipse at 50% 100%, ${rgba(color, 0.12)} 0%, transparent 70%)`,
                        filter: "blur(16px)",
                        zIndex: -1,
                      }}
                    />
                  )}

                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: isHovered
                          ? `linear-gradient(135deg, ${rgba(color, 0.18)}, ${rgba(color, 0.08)})`
                          : `${rgba(color, 0.12)}`,
                        boxShadow: isHovered ? `0 4px 16px ${rgba(color, 0.2)}` : "none",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Icon size={21} style={{ color }} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#2D2D3A] text-[15px] leading-tight">{title}</h3>
                      <div className="h-0.5 rounded-full mt-1.5 transition-all duration-300" style={{ backgroundColor: color, width: isHovered ? "100%" : "0%" }} />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {chips.map((chip) => (
                      <span
                        key={chip}
                        className="px-2.5 py-1 text-[11px] font-semibold rounded-full"
                        style={{
                          backgroundColor: rgba(color, 0.08),
                          color,
                          border: `1px solid ${rgba(color, 0.15)}`,
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ── PROYECTOS — Premium upgrade
      ══════════════════════════════════════════════════════ */}
      <section id="proyectos" className="py-28 lg:py-36 relative overflow-hidden">
        {/* Dynamic layered background */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #F8F7F5 0%, #F5F1FA 50%, #ECE7F5 100%)" }}
        />

        {/* Textura de puntos muy tenue */}
        <div className="absolute inset-0 dot-pattern opacity-[0.35] pointer-events-none" />

        {/* Spotlight sutil central de fondo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[280px] h-[150px] md:w-[700px] md:h-[300px] rounded-full bg-[#C9A0C0]/10 blur-[70px] md:blur-[100px] pointer-events-none animate-pulse-soft" />

        {/* Orbes de luz animados laterales */}
        <div
          className="absolute -top-32 right-0 w-[300px] h-[300px] md:w-[650px] md:h-[650px] rounded-full pointer-events-none animate-float-slow"
          style={{ background: "radial-gradient(circle, rgba(63,107,165,0.08) 0%, transparent 60%)", filter: "blur(70px)" }}
        />
        <div
          className="absolute -bottom-32 left-0 w-[250px] h-[250px] md:w-[500px] md:h-[500px] rounded-full pointer-events-none animate-float-slow-reverse"
          style={{ background: "radial-gradient(circle, rgba(201,160,192,0.1) 0%, transparent 60%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[250px] md:w-[600px] md:h-[400px] pointer-events-none animate-pulse-soft"
          style={{ background: "radial-gradient(ellipse, rgba(232,165,152,0.05) 0%, transparent 70%)", filter: "blur(60px)" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 z-10">
          <SectionHeader label="Proyectos" title="Proyectos destacados" accent="destacados" />

          <div className="grid lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => {
              const isHovered = hoveredProject === idx;
              return (
                <div
                  key={project.title}
                  className="relative bg-white/95 rounded-2xl overflow-hidden flex flex-col border border-[#1E3A5F]/5 z-10 hover:z-20"
                  style={{
                    boxShadow: isHovered
                      ? `0 32px 75px ${rgba(project.color, 0.18)}, 0 12px 30px rgba(30,58,95,0.05), 0 0 16px ${rgba(project.color, 0.3)}, 0 0 0 1px ${rgba(project.color, 0.08)}`
                      : "0 4px 20px rgba(30,58,95,0.03), 0 1px 4px rgba(30,58,95,0.02)",
                    transform: isHovered ? "translateY(-8px)" : "translateY(0)",
                    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  onMouseEnter={() => setHoveredProject(idx)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  {/* Glow halo outside card */}
                  {isHovered && (
                    <div
                      className="absolute -inset-8 rounded-3xl pointer-events-none"
                      style={{
                        background: `radial-gradient(ellipse at 50% 50%, ${rgba(project.color, 0.1)} 0%, transparent 70%)`,
                        filter: "blur(20px)",
                        zIndex: -1,
                      }}
                    />
                  )}

                  {/* Image */}
                  <div className="relative h-52 overflow-hidden bg-[#EDF0F7]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      style={{
                        transform: isHovered ? "scale(1.08)" : "scale(1)",
                        transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                    {/* Multi-layer overlay */}
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${rgba(project.color, 0.45)} 0%, rgba(0,0,0,0.08) 50%, transparent 100%)` }} />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/15 to-transparent" />

                    {project.featured && (
                      <div
                        className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-3 py-1.5 text-white text-[11px] font-bold rounded-full shadow-lg"
                        style={{ background: "linear-gradient(135deg, #C9A0C0, #D89AB8)", boxShadow: "0 4px 16px rgba(201,160,192,0.5)" }}
                      >
                        <Star size={10} fill="white" />
                        Destacado
                      </div>
                    )}

                    {/* Color strip at bottom of image */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1"
                      style={{ background: `linear-gradient(90deg, ${project.color}, ${rgba(project.color, 0.4)})` }}
                    />

                    {/* Category label bottom-left */}
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[11px] text-white/80 font-semibold tracking-wide bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded-md">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-[#2D2D3A] mb-2 leading-tight">{project.title}</h3>
                    <p className="text-sm text-[#2D2D3A]/55 leading-relaxed mb-5 flex-1">{project.description}</p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[11px] rounded-full font-bold"
                          style={{
                            backgroundColor: rgba(project.color, 0.08),
                            color: project.color,
                            border: `1px solid ${rgba(project.color, 0.15)}`
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2.5">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[13px] font-bold text-white hover:opacity-90 active:scale-[0.98] transition-all duration-300 shadow-sm cursor-pointer"
                          style={{
                            background: `linear-gradient(135deg, ${project.color}, ${rgba(project.color, 0.8)})`,
                            boxShadow: `0 4px 16px ${rgba(project.color, 0.25)}`,
                          }}
                        >
                          <ExternalLink size={13} />
                          Demo
                        </a>
                      ) : (
                        <button
                          disabled
                          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[12px] font-bold bg-[#F0EEF5] text-[#2D2D3A]/40 cursor-not-allowed border border-transparent"
                        >
                          <ExternalLink size={13} />
                          Demo próximamente
                        </button>
                      )}
                      {project.codeUrl ? (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[13px] font-bold border-2 active:scale-[0.98] transition-all duration-300 cursor-pointer"
                          style={{
                            borderColor: rgba(project.color, 0.25),
                            color: project.color,
                            backgroundColor: isHovered ? rgba(project.color, 0.06) : "transparent",
                          }}
                        >
                          <Code size={13} />
                          Código
                        </a>
                      ) : (
                        <button
                          disabled
                          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[12px] font-bold bg-[#F0EEF5] text-[#2D2D3A]/40 cursor-not-allowed border border-transparent"
                        >
                          <Code size={13} />
                          Código próximamente
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ── EXPERIENCIA — Editorial timeline upgrade
      ══════════════════════════════════════════════════════ */}
      <section id="experiencia" className="py-28 lg:py-36 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, #E2DDED 0%, #DCD6EC 50%, #D2CADA 100%)" }}
        />
        {/* Nodos y puntos de recorrido tecnológicos en el fondo */}
        <div className="absolute inset-0 circuit-pattern opacity-[0.08] md:opacity-[0.14] pointer-events-none" />
        <div className="absolute inset-0 dot-pattern opacity-[0.4] pointer-events-none" />

        {/* Soft slow-floating orbs */}
        <div
          className="absolute top-0 right-1/4 w-[280px] h-[280px] md:w-[450px] md:h-[450px] rounded-full pointer-events-none animate-float-slow"
          style={{ background: "radial-gradient(circle, rgba(63,107,165,0.12) 0%, transparent 65%)", filter: "blur(70px)" }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[220px] h-[220px] md:w-[350px] md:h-[350px] rounded-full pointer-events-none animate-float-slow-reverse"
          style={{ background: "radial-gradient(circle, rgba(201,160,192,0.15) 0%, transparent 65%)", filter: "blur(60px)" }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 z-10">
          <SectionHeader label="Experiencia" title="Experiencia profesional" accent="profesional" />

          <div className="relative">
            {/* Canal luminoso vertical (timeline-light) */}
            <div
              className="absolute left-[16px] top-6 bottom-6 w-4 timeline-light pointer-events-none rounded-full"
            />
            {/* Glowing line path behind the actual line */}
            <div
              className="absolute left-[21px] top-6 bottom-6 w-1 rounded-full bg-white/40 blur-[2px] pointer-events-none"
            />
            {/* Gradient timeline line */}
            <div
              className="absolute left-[23px] top-6 bottom-6 w-0.5 rounded-full"
              style={{ background: "linear-gradient(to bottom, #3F6BA5 0%, #C9A0C0 50%, rgba(201,160,192,0.2) 100%)" }}
            />

            <div className="flex flex-col gap-8">
              {EXPERIENCE.map(({ role, company, period, description, tags, color }, idx) => {
                const isHovered = hoveredExp === idx;
                return (
                  <div key={idx} className="relative pl-16">
                    {/* Node with glow ring */}
                    <div className="absolute left-[14px] top-6 z-10">
                      <div
                        className="relative w-[18px] h-[18px] rounded-full border-4 transition-all duration-300"
                        style={{
                          backgroundColor: color,
                          borderColor: isHovered ? "#fff" : "#DDD8EB",
                          boxShadow: isHovered
                            ? `0 0 0 6px ${rgba(color, 0.25)}, 0 0 20px ${rgba(color, 0.6)}`
                            : `0 0 0 4px ${rgba(color, 0.15)}, 0 0 16px ${rgba(color, 0.3)}`,
                        }}
                      />
                    </div>

                    <div
                      className="bg-white/95 rounded-2xl p-6 cursor-default border border-[#1E3A5F]/5 transition-all duration-300 z-10"
                      style={{
                        borderLeft: `4px solid ${color}`,
                        boxShadow: isHovered
                          ? `0 24px 60px ${rgba(color, 0.15)}, 0 8px 24px rgba(0,0,0,0.06), 0 0 0 1px ${rgba(color, 0.08)}`
                          : "0 4px 20px rgba(30,58,95,0.03), 0 1px 4px rgba(30,58,95,0.02)",
                        transform: isHovered ? "translateX(6px)" : "translateX(0)",
                      }}
                      onMouseEnter={() => setHoveredExp(idx)}
                      onMouseLeave={() => setHoveredExp(null)}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="font-bold text-[#2D2D3A] text-lg leading-tight">{role}</h3>
                          <p className="text-sm text-[#2D2D3A]/45 mt-0.5 font-medium">{company}</p>
                        </div>
                        <span
                          className="px-3.5 py-1.5 text-xs font-bold rounded-full text-white flex-shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${color}, ${rgba(color, 0.75)})`,
                            boxShadow: `0 3px 10px ${rgba(color, 0.35)}`,
                          }}
                        >
                          {period}
                        </span>
                      </div>
                      <p className="text-sm text-[#2D2D3A]/55 leading-relaxed mb-4">{description}</p>
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-xs rounded-lg font-bold"
                            style={{
                              backgroundColor: rgba(color, 0.08),
                              color,
                              border: `1px solid ${rgba(color, 0.15)}`
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── EDUCACIÓN ── */}
      <section className="py-28 lg:py-36 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #F8F7F5 0%, #F3F1FA 50%, #ECE9F7 100%)" }}
        />
        {/* Marca de agua académica y textura de puntos */}
        <div className="absolute inset-0 academic-pattern opacity-[0.3] md:opacity-[0.5] pointer-events-none" />
        <div className="absolute inset-0 dot-pattern opacity-[0.4] pointer-events-none" />

        {/* Soft slow-floating orbs of low opacity */}
        <div
          className="absolute top-1/3 right-0 w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full pointer-events-none animate-float-slow"
          style={{ background: "radial-gradient(circle, rgba(63,107,165,0.08) 0%, transparent 65%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-1/3 left-0 w-[220px] h-[220px] md:w-[350px] md:h-[350px] rounded-full pointer-events-none animate-float-slow-reverse"
          style={{ background: "radial-gradient(circle, rgba(74,138,122,0.08) 0%, transparent 65%)", filter: "blur(55px)" }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 z-10">
          <SectionHeader label="Educación" title="Educación & aprendizaje" accent="aprendizaje" />

          <div className="flex flex-col gap-5">
            {EDUCATION.map(({ title, subtitle, institution, periodLabel, description, tags, icon: Icon, color }, idx) => (
              <div
                key={idx}
                className="group bg-white/95 rounded-2xl overflow-hidden border border-[#1E3A5F]/5 hover:-translate-y-0.5 transition-all duration-300 relative z-10"
                style={{
                  boxShadow: "0 4px 20px rgba(30,58,95,0.03), 0 1px 4px rgba(30,58,95,0.02)"
                }}
              >
                {/* Top accent stripe */}
                <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${color}, ${rgba(color, 0.25)})` }} />

                <div className="p-6 flex gap-5 items-start">
                  {/* Icon column */}
                  <div
                    className="w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${rgba(color, 0.18)}, ${rgba(color, 0.08)})`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.6), 0 4px 12px ${rgba(color, 0.1)}`,
                    }}
                  >
                    <Icon size={24} style={{ color }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="font-bold text-[#2D2D3A] text-base leading-tight">{title}</h3>
                        <div className="text-sm font-bold mt-0.5" style={{ color }}>{subtitle}</div>
                      </div>
                      <span
                        className="px-3 py-1 text-xs font-bold rounded-full text-white flex-shrink-0"
                        style={{ background: `linear-gradient(135deg, ${color}, ${rgba(color, 0.75)})`, boxShadow: `0 3px 10px ${rgba(color, 0.25)}` }}
                      >
                        {periodLabel}
                      </span>
                    </div>
                    <div className="text-xs text-[#2D2D3A]/35 mb-2.5 font-medium">{institution}</div>
                    <p className="text-sm text-[#2D2D3A]/55 leading-relaxed mb-3">{description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs rounded-md font-bold"
                          style={{
                            backgroundColor: rgba(color, 0.08),
                            color,
                            border: `1px solid ${rgba(color, 0.15)}`
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Year accent on far right */}
                  <div className="hidden sm:flex flex-col items-center justify-center w-16 flex-shrink-0">
                    <span className="text-4xl font-black leading-none select-none transition-colors duration-300 group-hover:text-opacity-80" style={{ color: rgba(color, 0.14) }}>
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>
                </div>

                {/* Bottom progress bar (decorative) */}
                <div className="mx-6 mb-4 h-0.5 rounded-full bg-[#F0EEF5]">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: idx === 0 ? "85%" : idx === 1 ? "70%" : "65%", background: `linear-gradient(90deg, ${color}, ${rgba(color, 0.2)})` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ── LOGROS & CREDENCIALES — Premium cards upgrade
      ══════════════════════════════════════════════════════ */}
      <section className="py-28 lg:py-36 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, #F6EEF6 0%, #F1E9F1 45%, #ECE1EC 100%)" }}
        />
        {/* Patrón de insignias y puntos de fondo */}
        <div className="absolute inset-0 badge-pattern opacity-[0.12] md:opacity-[0.22] pointer-events-none" />
        <div className="absolute inset-0 dot-pattern opacity-[0.25] md:opacity-[0.45] pointer-events-none" />

        {/* Rosado/lavanda orbs slow-floating */}
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[350px] h-[200px] md:w-[700px] md:h-[350px] rounded-full pointer-events-none animate-float-slow opacity-40 md:opacity-100"
          style={{ background: "radial-gradient(ellipse, rgba(216,154,184,0.12) 0%, transparent 65%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[300px] h-[150px] md:w-[600px] md:h-[300px] rounded-full pointer-events-none animate-float-slow-reverse opacity-40 md:opacity-100"
          style={{ background: "radial-gradient(ellipse, rgba(201,160,192,0.12) 0%, transparent 65%)", filter: "blur(50px)" }}
        />
        <div
          className="absolute top-1/2 left-0 w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-full pointer-events-none -translate-y-1/2 animate-pulse-soft opacity-30 md:opacity-100"
          style={{ background: "radial-gradient(circle, rgba(63,107,165,0.07) 0%, transparent 65%)", filter: "blur(40px)" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 z-10">
          <SectionHeader label="Logros" title="Logros & credenciales" accent="credenciales" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACHIEVEMENTS.map(({ title, icon: Icon, color, items }, idx) => {
              const isHovered = hoveredAchieve === idx;
              return (
                <div
                  key={title}
                  className="relative bg-white/95 rounded-2xl overflow-hidden cursor-default border border-[#1E3A5F]/5 z-10"
                  style={{
                    boxShadow: isHovered
                      ? `0 32px 70px ${rgba(color, 0.16)}, 0 10px 28px rgba(0,0,0,0.07), 0 0 16px ${rgba(color, 0.25)}, 0 0 0 1px ${rgba(color, 0.08)}`
                      : "0 4px 20px rgba(30,58,95,0.03), 0 1px 4px rgba(30,58,95,0.02)",
                    transform: isHovered ? "translateY(-10px) scale(1.01)" : "translateY(0) scale(1)",
                    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  onMouseEnter={() => setHoveredAchieve(idx)}
                  onMouseLeave={() => setHoveredAchieve(null)}
                >
                  {/* Top color stripe */}
                  <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${color}, ${rgba(color, 0.3)})` }} />

                  <div className="p-6">
                    {/* Large icon circle */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                      style={{
                        background: isHovered
                          ? `linear-gradient(135deg, ${rgba(color, 0.2)}, ${rgba(color, 0.08)})`
                          : `linear-gradient(135deg, ${rgba(color, 0.14)}, ${rgba(color, 0.06)})`,
                        boxShadow: isHovered ? `0 6px 20px ${rgba(color, 0.22)}, inset 0 1px 0 rgba(255,255,255,0.6)` : `inset 0 1px 0 rgba(255,255,255,0.6)`,
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Icon size={24} style={{ color }} />
                    </div>

                    <h3 className="font-bold text-[#2D2D3A] mb-4 text-[14px] leading-snug">{title}</h3>

                    <ul className="space-y-2.5">
                      {items.map((item, i) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#2D2D3A]/58">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ backgroundColor: rgba(color, 0.12) }}
                          >
                            <span className="text-[9px] font-black" style={{ color }}>{i + 1}</span>
                          </div>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ── CONTACTO — Rich, invitation-quality upgrade
      ══════════════════════════════════════════════════════ */}
      <section id="contacto" className="py-28 lg:py-36 relative overflow-hidden">
        {/* Rich multi-layer background */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #F8F7F5 0%, #F2EEF8 30%, #EBE5F2 60%, #E2DCED 100%)" }}
        />
        {/* Marca de agua de contacto y textura de puntos */}
        <div className="absolute inset-0 contact-pattern opacity-[0.1] md:opacity-[0.2] pointer-events-none" />
        <div className="absolute inset-0 dot-pattern opacity-[0.25] md:opacity-[0.45] pointer-events-none" />

        {/* Orb cluster - pointer-events-none and slow-floating */}
        <div
          className="absolute top-0 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full pointer-events-none animate-float-slow opacity-45 md:opacity-100"
          style={{ background: "radial-gradient(circle, rgba(63,107,165,0.08) 0%, transparent 60%)", filter: "blur(80px)", transform: "translateY(-40%)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full pointer-events-none animate-float-slow-reverse opacity-45 md:opacity-100"
          style={{ background: "radial-gradient(circle, rgba(201,160,192,0.12) 0%, transparent 60%)", filter: "blur(70px)", transform: "translateY(40%)" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-full pointer-events-none animate-pulse-soft opacity-30 md:opacity-100"
          style={{ background: "radial-gradient(circle, rgba(216,154,184,0.08) 0%, transparent 65%)", filter: "blur(60px)" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 z-10">
          <SectionHeader label="Contacto" title="Hablemos juntas" accent="juntas" />

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left — contact links */}
            <div>
              <p className="text-[#2D2D3A]/55 mb-8 leading-relaxed text-[15px] max-w-md">
                Estoy abierta a oportunidades de prácticas, proyectos colaborativos y networking tecnológico. No dudes en escribirme.
              </p>

              <div className="flex flex-col gap-3">
                {[
                  { icon: Github, label: "GitHub", value: "ArianneRios", color: "#2D2D3A", url: "https://github.com/ArianneRios" },
                  { icon: Linkedin, label: "LinkedIn", value: "Arianne Ríos Llanos", color: "#0A66C2", url: "https://www.linkedin.com/in/arianne-rios-llanos-032462305" },
                  { icon: Instagram, label: "Instagram", value: "@_arianll_", color: "#E1306C", url: "https://www.instagram.com/_arianll_?igsh=bnB4bzFycWtjdnk3" },
                  { icon: Mail, label: "Email", value: "rillari08.17l@gmail.com", color: "#3F6BA5", url: "mailto:rillari08.17l@gmail.com" },
                  { icon: MapPin, label: "Ubicación", value: "La Paz, Bolivia", color: "#4A8A7A", url: "https://maps.google.com/?q=La+Paz,+Bolivia" },
                ].map(({ icon: Icon, label, value, color, url }, idx) => {
                  const isHovered = hoveredContact === idx;
                  return (
                    <a
                      key={label}
                      href={url}
                      target={label !== "Email" && label !== "Celular" && label !== "Ubicación" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 bg-white/95 rounded-xl cursor-pointer border border-[#E8E4F0]/80 z-10"
                      style={{
                        boxShadow: isHovered
                          ? `0 16px 36px ${rgba(color, 0.12)}, 0 4px 12px rgba(30,58,95,0.04), 0 0 0 1px ${rgba(color, 0.2)}`
                          : "0 2px 12px rgba(30,58,95,0.02)",
                        transform: isHovered ? "translateX(6px)" : "translateX(0)",
                        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                      onMouseEnter={() => setHoveredContact(idx)}
                      onMouseLeave={() => setHoveredContact(null)}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: rgba(color, isHovered ? 0.14 : 0.1),
                          boxShadow: isHovered ? `0 4px 12px ${rgba(color, 0.18)}` : "none",
                          transition: "all 0.25s ease",
                        }}
                      >
                        <Icon size={17} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] text-[#2D2D3A]/35 font-bold tracking-widest uppercase">{label}</div>
                        <div className="text-[14px] font-semibold text-[#2D2D3A] truncate mt-0.5">{value}</div>
                      </div>
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: isHovered ? rgba(color, 0.12) : "transparent",
                          transition: "all 0.25s ease",
                        }}
                      >
                        <ArrowRight
                          size={14}
                          style={{
                            color: isHovered ? color : "#2D2D3A30",
                            transform: isHovered ? "translateX(2px)" : "none",
                            transition: "all 0.25s ease",
                          }}
                        />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right — form with glow */}
            <div className="relative">
              {/* Ambient glow behind form */}
              <div
                className="absolute -inset-10 rounded-3xl pointer-events-none animate-pulse-soft"
                style={{
                  background: "radial-gradient(circle, rgba(201,160,192,0.16) 0%, rgba(63,107,165,0.1) 50%, transparent 80%)",
                  filter: "blur(40px)",
                }}
              />

              <div
                className="relative bg-white/95 rounded-2xl p-8 border border-[#1E3A5F]/5 z-10"
                style={{
                  boxShadow: "0 20px 50px rgba(30,58,95,0.06), 0 4px 12px rgba(30,58,95,0.03)"
                }}
              >
                {/* Top gradient line */}
                <div className="absolute top-0 left-8 right-8 h-0.5 rounded-full" style={{ background: "linear-gradient(90deg, transparent, #C9A0C0, #3F6BA5, transparent)" }} />

                <h3 className="font-bold text-[#2D2D3A] text-xl mb-1">Envíame un mensaje</h3>
                <p className="text-sm text-[#2D2D3A]/40 mb-7">Te responderé en menos de 48 horas.</p>

                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                  {["name", "email"].map((field) => (
                    <div key={field}>
                      <label className="block text-[13px] font-bold text-[#2D2D3A] mb-1.5 capitalize">
                        {field === "name" ? "Nombre" : "Email"}
                      </label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        value={form[field as "name" | "email"]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        placeholder={field === "name" ? "Tu nombre completo" : "tu@email.com"}
                        onFocus={() => setFocusedInput(field)}
                        onBlur={() => setFocusedInput(null)}
                        className="w-full px-4 py-3 rounded-xl text-[#2D2D3A] text-sm placeholder:text-[#2D2D3A]/25 outline-none transition-all"
                        style={{
                          backgroundColor: "#F8F7F5",
                          border: focusedInput === field ? "1.5px solid #3F6BA5" : "1.5px solid #E8E4F0",
                          boxShadow: focusedInput === field ? "0 0 0 3px rgba(63,107,165,0.1), 0 2px 8px rgba(63,107,165,0.06)" : "none",
                          transition: "all 0.2s ease",
                        }}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-[13px] font-bold text-[#2D2D3A] mb-1.5">Mensaje</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Cuéntame sobre tu proyecto o propuesta..."
                      rows={5}
                      onFocus={() => setFocusedInput("message")}
                      onBlur={() => setFocusedInput(null)}
                      className="w-full px-4 py-3 rounded-xl text-[#2D2D3A] text-sm placeholder:text-[#2D2D3A]/25 outline-none resize-none transition-all"
                      style={{
                        backgroundColor: "#F8F7F5",
                        border: focusedInput === "message" ? "1.5px solid #3F6BA5" : "1.5px solid #E8E4F0",
                        boxShadow: focusedInput === "message" ? "0 0 0 3px rgba(63,107,165,0.1), 0 2px 8px rgba(63,107,165,0.06)" : "none",
                        transition: "all 0.2s ease",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                    style={{
                      background: "linear-gradient(135deg, #1E3A5F 0%, #2E5085 100%)",
                      boxShadow: "0 8px 28px rgba(30,58,95,0.28), 0 2px 8px rgba(30,58,95,0.15), inset 0 1px 0 rgba(255,255,255,0.08)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #3F6BA5 0%, #5580B8 100%)";
                      e.currentTarget.style.boxShadow = "0 12px 36px rgba(63,107,165,0.32), 0 2px 8px rgba(63,107,165,0.2), inset 0 1px 0 rgba(255,255,255,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #1E3A5F 0%, #2E5085 100%)";
                      e.currentTarget.style.boxShadow = "0 8px 28px rgba(30,58,95,0.28), 0 2px 8px rgba(30,58,95,0.15), inset 0 1px 0 rgba(255,255,255,0.08)";
                    }}
                  >
                    Enviar mensaje
                    <ArrowRight size={15} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 bg-[#1E3A5F] relative overflow-hidden shadow-[0_-8px_30px_rgba(30,58,95,0.12)]">
        {/* Línea divisoria superior difuminada */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-5 z-10">
          <p className="text-white/40 text-sm text-center sm:text-left">
            Developed with <span className="text-[#D89AB8]">♥</span> by{" "}
            <span className="text-[#C9A0C0] font-semibold">Arianne Ríos Llanos</span>
          </p>
          <div className="flex items-center gap-2">
            {[
              { icon: Github, href: "https://github.com/ArianneRios", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/arianne-rios-llanos-032462305", label: "LinkedIn" },
              { icon: Instagram, href: "https://www.instagram.com/_arianll_?igsh=bnB4bzFycWtjdnk3", label: "Instagram" },
              { icon: Mail, href: "mailto:rillari08.17l@gmail.com", label: "Email" }
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
          <button onClick={() => scrollTo("inicio")} className="flex items-center gap-1.5 text-white/40 text-sm hover:text-white hover:-translate-y-0.5 transition-all duration-300 cursor-pointer">
            <ChevronUp size={14} />
            Volver arriba
          </button>
        </div>
      </footer>
    </div>
  );
}
