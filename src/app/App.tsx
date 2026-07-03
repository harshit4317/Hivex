import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logo from "@/imports/logo.png";
import clientLogos from "@/imports/image-1.png";
import {
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  Search,
  Megaphone,
  FileText,
  Star,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  BarChart2,
  Globe,
  Zap,
  Target,
  Users,
  Award,
  MessageSquare,
  Facebook,
  Youtube,
  Instagram,
  Twitter,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Organic", href: "#organic" },
  { label: "Paid Ads", href: "#paid" },
  { label: "PR", href: "#pr" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Search,
    label: "Organic Growth",
    desc: "SEO, content strategy, and authority building that compounds over time.",
    href: "#organic",
  },
  {
    icon: Target,
    label: "Paid Advertising",
    desc: "Precision-targeted campaigns across Google, Meta, and programmatic channels.",
    href: "#paid",
  },
  {
    icon: Megaphone,
    label: "Public Relations",
    desc: "Media placements, press releases, and brand reputation management.",
    href: "#pr",
  },
  {
    icon: FileText,
    label: "Content Marketing",
    desc: "Editorial content that attracts, educates, and converts your audience.",
    href: "#organic",
  },
  {
    icon: BarChart2,
    label: "Analytics & Reporting",
    desc: "Data-driven insights and real-time dashboards to track every metric.",
    href: "#results",
  },
  {
    icon: Globe,
    label: "Social Media",
    desc: "Platform-native content and community management at scale.",
    href: "#paid",
  },
];

const ORGANIC_SERVICES = [
  { title: "Technical SEO", desc: "Site audits, Core Web Vitals, structured data, and crawl efficiency.", icon: Search },
  { title: "Keyword Strategy", desc: "Deep competitive research mapping intent to revenue across your full funnel.", icon: Target },
  { title: "Link Building", desc: "White-hat outreach to authoritative domains that elevate domain rating.", icon: TrendingUp },
  { title: "Content Marketing", desc: "Long-form editorial, pillar pages, and topic clusters that rank and convert.", icon: FileText },
];

const PAID_SERVICES = [
  { title: "Google Ads", desc: "Search, Shopping, Performance Max, and Display campaigns managed for ROI." },
  { title: "Meta Advertising", desc: "Facebook and Instagram campaigns leveraging first-party data and lookalikes." },
  { title: "Programmatic Display", desc: "DSP-based audience targeting across premium publisher networks." },
  { title: "LinkedIn Ads", desc: "B2B lead generation and account-based marketing on LinkedIn's platform." },
  { title: "YouTube & CTV", desc: "Video advertising built for awareness, consideration, and direct response." },
  { title: "Retargeting", desc: "Multi-channel re-engagement sequences that recapture high-intent visitors." },
];

const PR_SERVICES = [
  { title: "Media Relations", desc: "Relationships with 2,400+ journalists and editors across trade, national, and digital press.", icon: MessageSquare },
  { title: "Press Releases", desc: "Newsworthy narratives crafted to earn pickup from relevant publications.", icon: FileText },
  { title: "Reputation Management", desc: "Proactive brand monitoring and crisis communication protocols.", icon: Award },
  { title: "Thought Leadership", desc: "Byline placements and speaker positioning that build executive authority.", icon: Star },
];

const STATS = [
  { value: "380+", label: "Clients Served", icon: Users },
  { value: "4.8x", label: "Average ROAS", icon: TrendingUp },
  { value: "92%", label: "Client Retention", icon: CheckCircle },
  { value: "$240M", label: "Revenue Generated", icon: BarChart2 },
];


const PROCESS = [
  { step: "01", title: "Discovery", desc: "Deep audit of your current digital presence, competitors, and growth opportunities." },
  { step: "02", title: "Strategy", desc: "A bespoke multi-channel roadmap aligned to your revenue goals and timeline." },
  { step: "03", title: "Execution", desc: "Dedicated teams launch campaigns with relentless attention to quality and precision." },
  { step: "04", title: "Optimize", desc: "Continuous A/B testing, data analysis, and iteration to compound your results." },
];

// Floating social icon pill
function SocialBadge({
  icon: Icon,
  label,
  color,
  style,
}: {
  icon: React.ElementType;
  label: string;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        background: "#fff",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        border: `2px solid ${color}20`,
        ...style,
      }}
      title={label}
    >
      <Icon size={22} color={color} />
    </div>
  );
}

function StatBadge({
  value,
  label,
  style,
}: {
  value: string;
  label: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        background: "#fff",
        borderRadius: "14px",
        padding: "10px 16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        minWidth: "130px",
        ...style,
      }}
    >
      <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "#2D3142", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        {value}
      </div>
      <div style={{ fontSize: "0.72rem", color: "#9DA3B4", fontWeight: 500 }}>{label}</div>
    </div>
  );
}

function FloatingCard3D({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `perspective(800px) rotateX(${(-y / rect.height) * 8}deg) rotateY(${(x / rect.width) * 8}deg) translateZ(6px)`;
  };
  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ transition: "transform 0.15s ease-out", willChange: "transform" }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#ffffff",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        color: "#2D3142",
      }}
    >
      {/* ── NAV ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(255,255,255,0.95)" : "#ffffff",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: "1px solid rgba(45,49,66,0.08)",
          transition: "background 0.3s",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo — bigger */}
          <button onClick={() => scrollTo("#hero")} style={{ display: "flex", alignItems: "center", gap: "4px", background: "none", border: "none", cursor: "pointer" }}>
            <ImageWithFallback
              src={logo}
              alt="HiveX logo"
              style={{ height: "64px", width: "auto", objectFit: "contain" }}
            />
          </button>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#2D3142",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  transition: "color 0.2s",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F5A623")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#2D3142")}
              >
                {link.label}
              </button>
            ))}

            <a
              href="tel:+918447068947"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(245,166,35,0.08)",
                border: "1px solid rgba(245,166,35,0.3)",
                borderRadius: "100px",
                padding: "8px 16px",
                fontSize: "0.82rem",
                fontWeight: 700,
                color: "#F5A623",
                textDecoration: "none",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              <Phone size={13} />
              +91 8447068947
            </a>

            <button
              onClick={() => scrollTo("#contact")}
              style={{
                background: "#F5A623",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 22px",
                fontWeight: 700,
                fontSize: "0.875rem",
                cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "opacity 0.2s",
                boxShadow: "0 4px 14px rgba(245,166,35,0.35)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Get Started
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#2D3142" }}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div style={{ background: "#fff", borderTop: "1px solid rgba(45,49,66,0.08)", padding: "1.25rem 1.5rem 2rem" }}>
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left py-3"
                style={{ color: "#2D3142", fontWeight: 600, background: "none", border: "none", cursor: "pointer", fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              style={{
                marginTop: "1rem",
                background: "#F5A623",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "12px 24px",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                width: "100%",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        id="hero"
        style={{
          minHeight: "100vh",
          paddingTop: "88px",
          background: "linear-gradient(135deg, #F8F9FF 0%, #FFF8EE 50%, #F0F4FF 100%)",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Soft background circles */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.12) 0%, transparent 70%)" }} />
          <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)" }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* LEFT — copy */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(245,166,35,0.1)",
                  border: "1px solid rgba(245,166,35,0.3)",
                  borderRadius: "100px",
                  padding: "6px 16px",
                  marginBottom: "1.75rem",
                }}
              >
                <Zap size={12} color="#F5A623" />
                <span style={{ fontSize: "0.78rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>
                  WELCOME TO HIVEX
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.4rem, 5vw, 4rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "#1A1D2E",
                  marginBottom: "1.25rem",
                }}
              >
                Full-Service
                <br />
                <span style={{ color: "#F5A623" }}>Digital Marketing</span>
                <br />
                Agency
              </h1>

              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.75,
                  color: "#6B7280",
                  maxWidth: "460px",
                  marginBottom: "2.25rem",
                }}
              >
                HiveX delivers organic growth, precision paid media, and earned PR that build brands and drive measurable revenue — not just impressions.
              </p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "2.5rem" }}>
                <button
                  onClick={() => scrollTo("#contact")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#F5A623",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "14px 28px",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    boxShadow: "0 6px 20px rgba(245,166,35,0.4)",
                    transition: "opacity 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.9"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  Get Started <ArrowRight size={17} />
                </button>

              </div>

              {/* Avatars + clients */}
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ display: "flex" }}>
                  {["photo-1639747279286-c07eecb47a0b", "photo-1718392372850-84ccd5d36e7a", "photo-1705645930353-0e335311ef20"].map((id, i) => (
                    <img
                      key={id}
                      src={`https://images.unsplash.com/${id}?w=48&h=48&fit=crop&auto=format`}
                      alt="Client avatar"
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        border: "2px solid #fff",
                        objectFit: "cover",
                        marginLeft: i > 0 ? "-10px" : 0,
                      }}
                    />
                  ))}
                </div>
                <div>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "2px" }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} color="#F5A623" fill="#F5A623" />)}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "#6B7280", fontWeight: 500 }}>3560+ Satisfied Clients</div>
                </div>
              </div>
            </div>

            {/* RIGHT — group of people with floating badges */}
            <div className="hidden lg:flex justify-center items-center" style={{ position: "relative", height: "520px" }}>
              {/* Group photo in rounded rectangle */}
              <div
                style={{
                  width: "100%",
                  maxWidth: "520px",
                  height: "440px",
                  borderRadius: "28px",
                  overflow: "hidden",
                  position: "relative",
                  boxShadow: "0 32px 80px rgba(99,102,241,0.14)",
                  border: "4px solid rgba(255,255,255,0.9)",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1758691736975-9f7f643d178e?w=700&h=500&fit=crop&auto=format"
                  alt="HiveX team — diverse group of marketing professionals"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                />
                {/* Subtle amber overlay at bottom */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(245,166,35,0.12) 100%)" }} />
              </div>

              {/* Floating social icons */}
              <SocialBadge icon={Facebook} label="Facebook" color="#1877F2" style={{ top: "40px", left: "-10px" }} />
              <SocialBadge icon={Youtube} label="YouTube" color="#FF0000" style={{ top: "110px", left: "-30px" }} />
              <SocialBadge icon={Instagram} label="Instagram" color="#E1306C" style={{ bottom: "120px", left: "-15px" }} />
              <SocialBadge icon={Twitter} label="Twitter / X" color="#1DA1F2" style={{ top: "40px", right: "-10px" }} />
              <div title="TikTok" style={{ position: "absolute", bottom: "160px", right: "-15px", width: "52px", height: "52px", borderRadius: "50%", background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem" }}>
                🎵
              </div>

              {/* Stat badges */}
              <StatBadge value="190+" label="Brands Joined" style={{ top: "10px", right: "-16px" }} />
              <StatBadge value="85%" label="Sales Growth" style={{ bottom: "40px", right: "-20px" }} />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: "1.5rem", left: "50%", transform: "translateX(-50%)", opacity: 0.35, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
          <div style={{ width: "1px", height: "32px", background: "linear-gradient(180deg, transparent, #F5A623)" }} />
          <ChevronDown size={14} color="#F5A623" />
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section id="services" style={{ padding: "7rem 0", background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(245,166,35,0.08)",
                border: "1px solid rgba(245,166,35,0.25)",
                borderRadius: "100px",
                padding: "5px 14px",
                marginBottom: "1.25rem",
              }}
            >
              <span style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>WHAT WE DO</span>
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1rem" }}>
              Every Channel. One Strategy.
            </h2>
            <p style={{ color: "#6B7280", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
              We connect organic, paid, and earned media into a unified growth engine built for your specific market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <FloatingCard3D key={i}>
                <button
                  onClick={() => scrollTo(svc.href)}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                    background: "#fff",
                    border: "1px solid rgba(45,49,66,0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    cursor: "pointer",
                    transition: "border-color 0.25s, box-shadow 0.25s, transform 0.2s",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,166,35,0.4)";
                    e.currentTarget.style.boxShadow = "0 12px 40px rgba(245,166,35,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(45,49,66,0.08)";
                    e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)";
                  }}
                >
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                    <svc.icon size={22} color="#F5A623" />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "#1A1D2E", marginBottom: "0.5rem" }}>{svc.label}</div>
                  <div style={{ fontSize: "0.875rem", color: "#6B7280", lineHeight: 1.65 }}>{svc.desc}</div>
                  <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", gap: "6px", color: "#F5A623", fontSize: "0.8rem", fontWeight: 700 }}>
                    Learn more <ArrowRight size={14} />
                  </div>
                </button>
              </FloatingCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ── ORGANIC ── */}
      <section id="organic" style={{ padding: "7rem 0", background: "#F8F9FF" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: "100px", padding: "5px 14px", marginBottom: "1.5rem" }}>
                <Search size={12} color="#F5A623" />
                <span style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>ORGANIC GROWTH</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1.25rem" }}>
                Own the Search Results That Matter
              </h2>
              <p style={{ color: "#6B7280", lineHeight: 1.75, marginBottom: "2.5rem", maxWidth: "460px" }}>
                Our SEO and content teams build sustainable traffic engines rooted in technical excellence, semantic authority, and audience-first content strategy.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {ORGANIC_SERVICES.map((item, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: "14px", padding: "1.25rem", border: "1px solid rgba(45,49,66,0.07)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.75rem" }}>
                      <item.icon size={16} color="#F5A623" />
                    </div>
                    <div style={{ fontWeight: 700, color: "#1A1D2E", fontSize: "0.9rem", marginBottom: "0.35rem" }}>{item.title}</div>
                    <div style={{ fontSize: "0.8rem", color: "#6B7280", lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=500&fit=crop&auto=format"
                alt="Analytics performance dashboard"
                style={{ width: "100%", borderRadius: "20px", display: "block", border: "1px solid rgba(45,49,66,0.06)", boxShadow: "0 24px 60px rgba(0,0,0,0.1)" }}
              />
              <div style={{ position: "absolute", bottom: "-20px", left: "50%", transform: "translateX(-50%)", background: "#fff", border: "1px solid rgba(245,166,35,0.2)", borderRadius: "14px", padding: "14px 24px", display: "flex", gap: "24px", whiteSpace: "nowrap", boxShadow: "0 16px 40px rgba(0,0,0,0.1)" }}>
                {[["184%", "Traffic Growth"], ["Top 3", "Rankings"], ["62%", "Click Rate"]].map(([v, l]) => (
                  <div key={l} style={{ textAlign: "center" }}>
                    <div style={{ fontWeight: 800, color: "#F5A623", fontSize: "1.1rem" }}>{v}</div>
                    <div style={{ fontSize: "0.7rem", color: "#6B7280" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAID ── */}
      <section id="paid" style={{ padding: "7rem 0", background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: "100px", padding: "5px 14px", marginBottom: "1.25rem" }}>
              <Target size={12} color="#F5A623" />
              <span style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>PAID ADVERTISING</span>
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1rem" }}>
              Precision Campaigns. Measurable Returns.
            </h2>
            <p style={{ color: "#6B7280", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
              We deploy paid media spend across every major platform, optimized to acquisition cost targets and real business outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PAID_SERVICES.map((item, i) => (
              <div
                key={i}
                style={{ background: "#fff", borderRadius: "16px", padding: "1.75rem", border: "1px solid rgba(45,49,66,0.07)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", transition: "box-shadow 0.2s, transform 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 16px 40px rgba(245,166,35,0.14)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5A623", marginBottom: "1rem", boxShadow: "0 0 6px rgba(245,166,35,0.5)" }} />
                <div style={{ fontWeight: 700, color: "#1A1D2E", fontSize: "1rem", marginBottom: "0.5rem" }}>{item.title}</div>
                <div style={{ fontSize: "0.875rem", color: "#6B7280", lineHeight: 1.65 }}>{item.desc}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "4rem", borderRadius: "20px", overflow: "hidden", position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=380&fit=crop&auto=format"
              alt="Digital marketing analytics dashboard on laptop"
              style={{ width: "100%", height: "300px", objectFit: "cover", display: "block" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(26,29,46,0.88) 0%, rgba(26,29,46,0.35) 60%, transparent 100%)", display: "flex", alignItems: "center", padding: "3rem" }}>
              <div>
                <div style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em", marginBottom: "0.75rem" }}>AVERAGE CLIENT RESULTS</div>
                <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
                  {[["4.8x", "ROAS"], ["-41%", "CPA"], ["+220%", "Impressions"], ["63%", "CTR Lift"]].map(([v, l]) => (
                    <div key={l}>
                      <div style={{ fontWeight: 800, color: "#fff", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>{v}</div>
                      <div style={{ fontSize: "0.75rem", color: "#C8CDD8", letterSpacing: "0.04em" }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PR ── */}
      <section id="pr" style={{ padding: "7rem 0", background: "#F8F9FF" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div style={{ position: "relative" }}>
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&h=520&fit=crop&auto=format"
                alt="PR team collaborating on media strategy"
                style={{ width: "100%", borderRadius: "20px", display: "block", border: "1px solid rgba(45,49,66,0.06)", boxShadow: "0 24px 60px rgba(0,0,0,0.1)" }}
              />
              <div style={{ position: "absolute", top: "24px", right: "-20px", background: "#fff", border: "1px solid rgba(245,166,35,0.2)", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 12px 36px rgba(0,0,0,0.1)" }}>
                <div style={{ fontSize: "0.7rem", color: "#6B7280", marginBottom: "4px" }}>Media Placements</div>
                <div style={{ fontWeight: 800, color: "#F5A623", fontSize: "1.5rem" }}>2,400+</div>
                <div style={{ fontSize: "0.7rem", color: "#6B7280" }}>Publications Reached</div>
              </div>
            </div>

            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: "100px", padding: "5px 14px", marginBottom: "1.5rem" }}>
                <Megaphone size={12} color="#F5A623" />
                <span style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>PUBLIC RELATIONS</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1.25rem" }}>
                Earn the Stories That Build Trust
              </h2>
              <p style={{ color: "#6B7280", lineHeight: 1.75, marginBottom: "2.5rem", maxWidth: "480px" }}>
                In a world saturated with ads, earned media carries the credibility that no paid channel can buy. Our PR team places your brand where your audience already looks for truth.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {PR_SERVICES.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "14px", alignItems: "flex-start", background: "#fff", borderRadius: "14px", padding: "1.25rem", border: "1px solid rgba(45,49,66,0.07)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                    <div style={{ width: "38px", height: "38px", minWidth: "38px", borderRadius: "10px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <item.icon size={16} color="#F5A623" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: "#1A1D2E", fontSize: "0.9rem", marginBottom: "0.25rem" }}>{item.title}</div>
                      <div style={{ fontSize: "0.82rem", color: "#6B7280", lineHeight: 1.6 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "1.5rem" }}>
                {["Forbes", "TechCrunch", "Wired", "Business Insider", "Fast Company"].map((pub) => (
                  <span key={pub} style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.2)", borderRadius: "8px", padding: "6px 12px", fontSize: "0.75rem", color: "#6B7280", fontWeight: 600 }}>{pub}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section style={{ padding: "7rem 0", background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: "100px", padding: "5px 14px", marginBottom: "1.25rem" }}>
              <span style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>HOW WE WORK</span>
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15 }}>
              From Day One to Scale
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((step, i) => (
              <div
                key={i}
                style={{ background: "#fff", borderRadius: "16px", padding: "2rem", border: "1px solid rgba(45,49,66,0.07)", position: "relative", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
              >
                <div style={{ position: "absolute", top: "16px", right: "16px", fontSize: "3rem", fontWeight: 800, color: "rgba(245,166,35,0.07)", lineHeight: 1 }}>
                  {step.step}
                </div>
                <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem", fontWeight: 800, fontSize: "0.85rem", color: "#F5A623" }}>
                  {step.step}
                </div>
                <div style={{ fontWeight: 700, color: "#1A1D2E", fontSize: "1rem", marginBottom: "0.5rem" }}>{step.title}</div>
                <div style={{ fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.65 }}>{step.desc}</div>
                {i < PROCESS.length - 1 && (
                  <div className="hidden lg:block" style={{ position: "absolute", top: "50%", right: "-18px", transform: "translateY(-50%)", zIndex: 2, color: "#F5A623", opacity: 0.4 }}>
                    <ArrowRight size={18} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section id="results" style={{ padding: "6rem 0", background: "#F8F9FF" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1rem" }}>
              Results We're Proud Of
            </h2>
            <p style={{ color: "#6B7280", maxWidth: "440px", margin: "0 auto", lineHeight: 1.7 }}>
              Numbers pulled from live client accounts, averaged across the last 12 months.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <FloatingCard3D key={i}>
                <div style={{ background: "#fff", borderRadius: "16px", padding: "2rem 1.5rem", border: "1px solid rgba(245,166,35,0.1)", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "50%", height: "2px", background: "linear-gradient(90deg, transparent, #F5A623, transparent)" }} />
                  <stat.icon size={24} color="#F5A623" style={{ margin: "0 auto 1rem" }} />
                  <div style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1, marginBottom: "0.5rem" }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "#6B7280", fontWeight: 500 }}>{stat.label}</div>
                </div>
              </FloatingCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENTS ── */}
      <section style={{ padding: "6rem 0", background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: "100px", padding: "5px 14px", marginBottom: "1.25rem" }}>
              <span style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>OUR CLIENTS</span>
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1rem" }}>
              Brands That Trust HiveX
            </h2>
            <p style={{ color: "#6B7280", maxWidth: "440px", margin: "0 auto", lineHeight: 1.7 }}>
              From startups to established enterprises, we drive growth across every industry.
            </p>
          </div>
          <div
            style={{
              background: "#F8F9FF",
              borderRadius: "24px",
              padding: "2.5rem",
              border: "1px solid rgba(45,49,66,0.07)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
            }}
          >
            <ImageWithFallback
              src={clientLogos}
              alt="HiveX client logos — AVPL, Startup Stars, Drone Planet, iQuantara, TalentSync, Farmer's City, ShivaTribe, Drone Council of India, Future Planet, COAI, India Mobile Congress"
              style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "6rem 0", background: "linear-gradient(135deg, #1A1D2E 0%, #2D3142 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "600px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="max-w-3xl mx-auto px-6 text-center" style={{ position: "relative", zIndex: 2 }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Ready to Grow With HiveX?
          </h2>
          <p style={{ color: "#9DA3B4", lineHeight: 1.7, marginBottom: "2.5rem", fontSize: "1.05rem" }}>
            Book a free 30-minute strategy call. We'll audit your current digital presence and identify your highest-leverage growth opportunities.
          </p>
          <button
            onClick={() => scrollTo("#contact")}
            style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#F5A623", color: "#fff", border: "none", borderRadius: "12px", padding: "16px 36px", fontWeight: 800, fontSize: "1.05rem", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: "0 0 40px rgba(245,166,35,0.35)", transition: "opacity 0.2s, transform 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Book Free Strategy Call <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "7rem 0", background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: "100px", padding: "5px 14px", marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "0.75rem", color: "#F5A623", fontWeight: 700, letterSpacing: "0.06em" }}>GET IN TOUCH</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#1A1D2E", letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1.25rem" }}>
                Let's Build Something That Scales
              </h2>
              <p style={{ color: "#6B7280", lineHeight: 1.75, marginBottom: "3rem", maxWidth: "420px" }}>
                Reach out directly or fill in the form. Our team responds within one business day.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[
                  { icon: Mail, label: "Email", value: "rajnishkumardwivedi768@gmail.com" },
                  { icon: Phone, label: "Phone", value: "+91 8447068947  |  +91 88001 72811" },
                  { icon: MapPin, label: "Location", value: "Gurugram, Haryana, India" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <div style={{ width: "40px", height: "40px", minWidth: "40px", borderRadius: "10px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <item.icon size={16} color="#F5A623" />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "#9DA3B4", fontWeight: 500 }}>{item.label}</div>
                      <div style={{ fontSize: "0.9rem", color: "#2D3142", fontWeight: 600 }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact image */}
            <div style={{ position: "relative", borderRadius: "24px", overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.1)", border: "1px solid rgba(45,49,66,0.06)" }}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=600&fit=crop&auto=format"
                alt="HiveX team working together at modern office"
                style={{ width: "100%", height: "100%", minHeight: "420px", objectFit: "cover", display: "block" }}
              />
              {/* Overlay with quick-contact info */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 35%, rgba(26,29,46,0.88) 100%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "2.5rem",
                }}
              >
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {[
                    { icon: Mail, text: "rajnishkumardwivedi768@gmail.com" },
                    { icon: Phone, text: "+91 8447068947" },
                    { icon: Phone, text: "+91 88001 72811" },
                    { icon: MapPin, text: "Gurugram, Haryana" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", borderRadius: "10px", padding: "8px 14px", border: "1px solid rgba(255,255,255,0.15)" }}>
                      <item.icon size={13} color="#F5A623" />
                      <span style={{ fontSize: "0.78rem", color: "#fff", fontWeight: 500 }}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(45,49,66,0.08)", padding: "3rem 0", background: "#F8F9FF" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
                <ImageWithFallback src={logo} alt="HiveX logo" style={{ height: "56px", width: "auto", objectFit: "contain" }} />
              </div>
              <p style={{ color: "#6B7280", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "300px" }}>
                Full-service digital marketing — organic growth, paid media, and PR — unified under one strategy, one team.
              </p>
            </div>

            <div>
              <div style={{ fontWeight: 700, color: "#1A1D2E", fontSize: "0.85rem", marginBottom: "1rem", letterSpacing: "0.04em" }}>SERVICES</div>
              {["SEO & Organic", "Paid Advertising", "Public Relations", "Content Marketing", "Analytics"].map((item) => (
                <div key={item} style={{ fontSize: "0.85rem", color: "#6B7280", marginBottom: "0.5rem", cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#F5A623")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7280")}
                >{item}</div>
              ))}
            </div>

            <div>
              <div style={{ fontWeight: 700, color: "#1A1D2E", fontSize: "0.85rem", marginBottom: "1rem", letterSpacing: "0.04em" }}>CONTACT</div>
              <div style={{ fontSize: "0.82rem", color: "#6B7280", marginBottom: "0.75rem", lineHeight: 1.6 }}>
                rajnishkumardwivedi768@gmail.com
              </div>
              <div style={{ fontSize: "0.82rem", color: "#6B7280", marginBottom: "0.5rem" }}>+91 8447068947</div>
              <div style={{ fontSize: "0.82rem", color: "#6B7280", marginBottom: "0.75rem" }}>+91 88001 72811</div>
              <div style={{ fontSize: "0.82rem", color: "#6B7280" }}>Gurugram, Haryana, India</div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(45,49,66,0.07)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ fontSize: "0.8rem", color: "#9DA3B4" }}>© 2025 HiveX Digital. All rights reserved.</div>
            <div style={{ display: "flex", gap: "20px" }}>
              {["Privacy Policy", "Terms of Service"].map((item) => (
                <span key={item} style={{ fontSize: "0.8rem", color: "#9DA3B4", cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#F5A623")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#9DA3B4")}
                >{item}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
