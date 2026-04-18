import { useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import { useEffect, useState } from "react";

/* ─── TOKENS ─── */
const DARK = {
  bg: "#000", bgCard: "#0a0a0a", bgSurf: "#111",
  border: "rgba(255,255,255,0.08)", borderHi: "rgba(255,255,255,0.20)",
  text: "#fff", text2: "rgba(255,255,255,0.52)", text3: "rgba(255,255,255,0.26)",
  navBg: "rgba(0,0,0,0.72)", grid: "rgba(255,255,255,0.045)",
  hover: "rgba(255,255,255,0.04)", tag: "rgba(255,255,255,0.06)",
  togBg: "rgba(255,255,255,0.07)", togBd: "rgba(255,255,255,0.12)",
  strip: "rgba(255,255,255,0.018)",
};
const LIGHT = {
  bg: "#fff", bgCard: "#fafafa", bgSurf: "#f4f4f5",
  border: "rgba(0,0,0,0.07)", borderHi: "rgba(0,0,0,0.18)",
  text: "#0a0a0a", text2: "rgba(0,0,0,0.50)", text3: "rgba(0,0,0,0.28)",
  navBg: "rgba(255,255,255,0.82)", grid: "rgba(0,0,0,0.048)",
  hover: "rgba(0,0,0,0.03)", tag: "rgba(0,0,0,0.05)",
  togBg: "rgba(0,0,0,0.05)", togBd: "rgba(0,0,0,0.10)",
  strip: "rgba(0,0,0,0.022)",
};

const ACCENT = "#6366f1";

/* ─── FEATURE CARDS DATA ─── */
const FEATURES = [
  {
    id: "matching",
    tag: "AI · MATCHING",
    title: "Smart Matching",
    desc: "Discover startups aligned with your thesis — filtered by sector, stage, geography, and check size. Every match is reasoned, not random.",
    stat: "142 startups in pool",
    accent: "#6366f1",
    route: "/investor-matching",
    icon: (color) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
      </svg>
    ),
  },
  {
    id: "advisor",
    tag: "GPT · ADVISOR",
    title: "AI Market Advisor",
    desc: "Ask anything about market conditions, sector trends, or macro scenarios. Powered by OpenAI — your always-on investment intelligence analyst.",
    stat: "Powered by GPT-4o",
    accent: "#8b5cf6",
    route: "/investor-advisor",
    icon: (color) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>
      </svg>
    ),
  },
  {
    id: "optimizer",
    tag: "FINANCE · AI",
    title: "Cost Optimizer",
    desc: "Analyse your portfolio's cost structure, fee layers, and capital efficiency. Get AI-driven recommendations to maximise net returns.",
    stat: "Portfolio analysis ready",
    accent: "#10b981",
    route: "/investor-cost-optimizer",
    icon: (color) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
  {
    id: "picks",
    tag: "CURATED · SWIPE",
    title: "Top Picks",
    desc: "Swipe through your highest-confidence startup matches. Express interest, pass, or save for later. Fresh picks are waiting for you today.",
    stat: "7 new picks today",
    accent: "#f59e0b",
    route: "/investor-top-picks",
    icon: (color) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
];

const STATS = [
  { label: "Startups matched",  value: "142",  delta: "+18 this week",    up: true  },
  { label: "Match accuracy",    value: "94%",   delta: "+2% vs last month", up: true  },
  { label: "Capital deployed",  value: "$2.4B", delta: "Platform total",   up: false },
  { label: "Top picks waiting", value: "7",     delta: "3 new today",      up: true  },
];

/* ─── ICONS ─── */
const SunIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);
const MoonIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);
const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

/* ─── FEATURE CARD ─── */
function FeatureCard({ feature, c, onClick }) {
  const [hovered, setHovered] = useState(false);
  const { id, tag, title, desc, stat, accent, icon } = feature;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: c.bgCard,
        border: `1px solid ${hovered ? c.borderHi : c.border}`,
        borderRadius: 16,
        padding: "28px 28px 24px",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        minHeight: 230,
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "border-color .2s, transform .2s",
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 3,
        background: accent, borderRadius: "16px 16px 0 0",
      }}/>

      {/* Icon */}
      <div style={{
        width: 44, height: 44, borderRadius: 10, marginBottom: 18,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: `${accent}15`, border: `1px solid ${accent}25`, flexShrink: 0,
      }}>
        {icon(accent)}
      </div>

      {/* Tag */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 5,
        padding: "3px 9px", borderRadius: 100, marginBottom: 12,
        fontSize: 10, fontFamily: "'SF Mono','Fira Code',monospace",
        letterSpacing: "0.5px", fontWeight: 600,
        background: `${accent}12`, color: accent,
        border: `1px solid ${accent}30`,
        width: "fit-content",
      }}>
        {tag}
      </div>

      {/* Title */}
      <div style={{
        fontSize: 17, fontWeight: 700, color: c.text,
        letterSpacing: "-0.3px", marginBottom: 8,
      }}>
        {title}
      </div>

      {/* Desc */}
      <div style={{
        fontSize: 13, color: c.text2, lineHeight: 1.65, flex: 1,
      }}>
        {desc}
      </div>

      {/* Footer */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginTop: 20, paddingTop: 16,
        borderTop: `1px solid ${c.border}`,
      }}>
        <div style={{
          fontSize: 11, fontFamily: "'SF Mono','Fira Code',monospace", color: c.text3,
        }}>
          {stat}
        </div>
        <div style={{
          width: 30, height: 30, borderRadius: 8,
          background: c.tag, border: `1px solid ${c.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: hovered ? c.text : c.text3,
          transform: hovered ? "translate(2px,-2px)" : "translate(0,0)",
          transition: "color .2s, transform .2s",
        }}>
          <ArrowIcon />
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN COMPONENT ─── */
export default function Investordashboard() {
  const navigate  = useNavigate();
  const { theme, setTheme } = useTheme();
  const c = theme === "dark" ? DARK : LIGHT;

  const [user,     setUser]     = useState({ firstName: "Investor", lastName: "" });
  const [dropOpen, setDropOpen] = useState(false);

  /* Auth check + fetch user info */
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res  = await fetch("http://localhost:5000/api/user/me", { credentials: "include" });
        if (!res.ok) return navigate("/investor-login");
        const data = await res.json();
        if (data.role !== "investor") return navigate("/");
        if (data.firstName) setUser({ firstName: data.firstName, lastName: data.lastName || "" });
      } catch {
        navigate("/investor-login");
      }
    };
    checkAuth();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      window.location.href = "/investor-login";
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const initials = `${user.firstName?.[0] ?? "I"}${user.lastName?.[0] ?? ""}`.toUpperCase();

  /* ── Background grid ── */
  const GridBg = () => (
    <>
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(${c.grid} 1px,transparent 1px),linear-gradient(90deg,${c.grid} 1px,transparent 1px)`,
        backgroundSize: "80px 80px",
      }}/>
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: `linear-gradient(to bottom,${c.bg} 0%,transparent 10%,transparent 55%,${c.bg} 100%),
                     linear-gradient(to right,${c.bg} 0%,transparent 6%,transparent 94%,${c.bg} 100%)`,
      }}/>
      <div style={{
        position: "fixed", top: "40%", left: "-5%", right: "-5%", bottom: "-5%",
        zIndex: 0, pointerEvents: "none",
        background: `linear-gradient(to right,#0a2a3a 0%,#0a4a52 8%,#006655 16%,#1a8a3a 28%,#5aa800 38%,#c8d800 45%,#d8e000 50%,#c0c800 55%,#d08000 62%,#c85000 72%,#aa2000 84%,#6a0a00 92%,#3a0000 100%)`,
        WebkitMaskImage: "linear-gradient(to bottom,transparent 0%,rgba(0,0,0,0.2) 20%,rgba(0,0,0,0.5) 50%,black 100%)",
        maskImage: "linear-gradient(to bottom,transparent 0%,rgba(0,0,0,0.2) 20%,rgba(0,0,0,0.5) 50%,black 100%)",
        opacity: theme === "dark" ? 0.35 : 0.10,
      }}/>
    </>
  );

  return (
    <div style={{
      minHeight: "100vh", background: c.bg, color: c.text,
      fontFamily: "'Inter',sans-serif", position: "relative", overflowX: "hidden",
    }}>
      <GridBg />

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px",
        background: c.navBg, borderBottom: `1px solid ${c.border}`,
        backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
      }}>
        {/* Logo */}
        <button onClick={() => navigate("/")} style={{
          display: "flex", alignItems: "center", gap: 9,
          background: "none", border: "none", color: c.text, cursor: "pointer", padding: 0,
        }}>
          <div style={{ width: 20, height: 20, clipPath: "polygon(50% 0%,100% 100%,0% 100%)", background: c.text }}/>
          <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.3px" }}>FundIQ</span>
        </button>

        {/* Badge */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6, padding: "4px 12px",
          borderRadius: 100, border: `1px solid ${ACCENT}33`, background: `${ACCENT}11`,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }}/>
          <span style={{
            fontSize: 12, fontFamily: "'SF Mono','Fira Code',monospace",
            color: ACCENT, letterSpacing: "0.5px",
          }}>
            INVESTOR DASHBOARD
          </span>
        </div>

        {/* Right controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} style={{
            width: 36, height: 36, borderRadius: 8, background: c.togBg,
            border: `1px solid ${c.togBd}`, display: "flex", alignItems: "center",
            justifyContent: "center", color: c.text, cursor: "pointer",
          }}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* User avatar dropdown */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setDropOpen(o => !o)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                height: 36, padding: "0 12px 0 6px", borderRadius: 100,
                background: c.togBg, border: `1px solid ${dropOpen ? c.borderHi : c.togBd}`,
                color: c.text, cursor: "pointer", fontFamily: "'Inter',sans-serif",
                transition: "border-color .15s",
              }}
            >
              <div style={{
                width: 26, height: 26, borderRadius: "50%",
                background: `${ACCENT}20`, border: `1px solid ${ACCENT}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, color: ACCENT,
              }}>
                {initials}
              </div>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{user.firstName}</span>
              {/* Chevron */}
              <svg
                width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                style={{
                  color: c.text3, marginLeft: 2,
                  transform: dropOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform .2s",
                }}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>

            {/* Dropdown */}
            {dropOpen && (
              <>
                {/* Backdrop */}
                <div
                  onClick={() => setDropOpen(false)}
                  style={{ position: "fixed", inset: 0, zIndex: 299 }}
                />
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", right: 0,
                  zIndex: 300, width: 220,
                  background: c.bgCard, border: `1px solid ${c.border}`,
                  borderRadius: 12, overflow: "hidden",
                  boxShadow: theme === "dark"
                    ? "0 8px 32px rgba(0,0,0,0.6)"
                    : "0 8px 32px rgba(0,0,0,0.12)",
                }}>
                  {/* User info header */}
                  <div style={{
                    padding: "14px 16px",
                    borderBottom: `1px solid ${c.border}`,
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                      background: `${ACCENT}20`, border: `1px solid ${ACCENT}40`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 700, color: ACCENT,
                    }}>
                      {initials}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: c.text }}>
                        {user.firstName} {user.lastName}
                      </div>
                      <div style={{ fontSize: 11, color: c.text3, marginTop: 1 }}>
                        Investor
                      </div>
                    </div>
                  </div>

                  {/* Menu items */}
                  {[
                    {
                      label: "Profile",
                      route: "/investor-profile",
                      icon: (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                        </svg>
                      ),
                    },
                    {
                      label: "Dashboard",
                      route: "/investor-dashboard",
                      icon: (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                          <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                        </svg>
                      ),
                    },
                    {
                      label: "Transactions",
                      route: "/investor-transactions",
                      icon: (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="1" x2="12" y2="23"/>
                          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                        </svg>
                      ),
                    },
                  ].map(({ label, route, icon }) => (
                    <button
                      key={label}
                      onClick={() => { setDropOpen(false); navigate(route); }}
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        width: "100%", padding: "11px 16px",
                        background: "none", border: "none",
                        color: c.text2, fontSize: 13, fontWeight: 500,
                        fontFamily: "'Inter',sans-serif", cursor: "pointer",
                        textAlign: "left", transition: "background .15s, color .15s",
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = c.hover;
                        e.currentTarget.style.color = c.text;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = "none";
                        e.currentTarget.style.color = c.text2;
                      }}
                    >
                      <span style={{ color: c.text3, display: "flex" }}>{icon}</span>
                      {label}
                    </button>
                  ))}

                  {/* Divider + Logout */}
                  <div style={{ borderTop: `1px solid ${c.border}`, margin: "4px 0" }}/>
                  <button
                    onClick={() => { setDropOpen(false); handleLogout(); }}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      width: "100%", padding: "11px 16px",
                      background: "none", border: "none",
                      color: "#f87171", fontSize: 13, fontWeight: 500,
                      fontFamily: "'Inter',sans-serif", cursor: "pointer",
                      textAlign: "left", transition: "background .15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.08)"}
                    onMouseLeave={e => e.currentTarget.style.background = "none"}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                      <polyline points="16 17 21 12 16 7"/>
                      <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                    Log Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── PAGE BODY ── */}
      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: 1100, margin: "0 auto",
        padding: "96px 32px 64px",
      }}>

        {/* ── PROFILE BANNER ── */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "28px 32px", borderRadius: 16,
          border: `1px solid ${c.border}`, background: c.bgCard,
          marginBottom: 32, position: "relative", overflow: "hidden",
        }}>
          {/* Top accent line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 3,
            background: `linear-gradient(to right,${ACCENT},#818cf8,${ACCENT})`,
            borderRadius: "16px 16px 0 0",
          }}/>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* Avatar */}
            <div style={{
              width: 56, height: 56, borderRadius: "50%",
              background: `${ACCENT}20`, border: `2px solid ${ACCENT}40`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 700, color: ACCENT, flexShrink: 0,
            }}>
              {initials}
            </div>

            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: c.text, letterSpacing: "-0.5px", marginBottom: 4 }}>
                Welcome back, {user.firstName}
              </div>
              <div style={{ fontSize: 13, color: c.text2, marginBottom: 8 }}>
                Your investor intelligence hub is ready.
              </div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "3px 10px", borderRadius: 100,
                background: `${ACCENT}10`, border: `1px solid ${ACCENT}30`,
                fontSize: 11, fontFamily: "'SF Mono','Fira Code',monospace",
                color: ACCENT, letterSpacing: "0.5px",
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }}/>
                INVESTOR PORTAL
              </div>
            </div>
          </div>

          {/* Create profile button */}
          <button
            onClick={() => navigate("/investor-profile")}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              height: 46, padding: "0 22px", borderRadius: 100,
              background: ACCENT, color: "#fff", border: "none",
              fontSize: 14, fontWeight: 600, fontFamily: "'Inter',sans-serif",
              cursor: "pointer", flexShrink: 0, transition: "opacity .2s, transform .15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = ".88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <PlusIcon />
            Create Investor Profile
          </button>
        </div>

        {/* ── STATS ROW ── */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))",
          gap: 12, marginBottom: 48,
        }}>
          {STATS.map(({ label, value, delta, up }) => (
            <div key={label} style={{
              background: c.bgCard, border: `1px solid ${c.border}`,
              borderRadius: 12, padding: "20px 18px",
              display: "flex", flexDirection: "column",
            }}>
              <div style={{ fontSize: 12, color: c.text3, marginBottom: 8, fontFamily: "'SF Mono','Fira Code',monospace", letterSpacing: "0.3px" }}>
                {label}
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-1px", color: c.text, marginBottom: 4 }}>
                {value}
              </div>
              <div style={{
                fontSize: 11, fontFamily: "'SF Mono','Fira Code',monospace",
                color: up ? "#10b981" : c.text3,
              }}>
                {up ? "↑ " : ""}{delta}
              </div>
            </div>
          ))}
        </div>

        {/* ── FEATURE CARDS ── */}
        <div style={{ marginBottom: 16 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            fontFamily: "'SF Mono','Fira Code',monospace", fontSize: 11,
            letterSpacing: "1.8px", textTransform: "uppercase",
            color: c.text3, marginBottom: 14,
          }}>
            <span style={{ width: 16, height: 1, background: c.text3, display: "block" }}/>
            Intelligence Tools
          </div>
          <h2 style={{
            fontSize: "clamp(22px,2.8vw,34px)", fontWeight: 800,
            letterSpacing: "-1.2px", color: c.text, marginBottom: 8,
          }}>
            Your four power tools.
          </h2>
          <p style={{ fontSize: 15, color: c.text2, lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
            Everything you need to find, evaluate, and close the right deals — all in one place.
          </p>
        </div>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))",
          gap: 16, marginBottom: 48,
        }}>
          {FEATURES.map(feature => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              c={c}
              onClick={() => navigate(feature.route)}
            />
          ))}
        </div>

        {/* ── ACTIVITY STRIP ── */}
        <div style={{
          background: c.bgCard, border: `1px solid ${c.border}`,
          borderRadius: 16, padding: "28px 32px",
        }}>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            marginBottom: 20,
          }}>
            <div>
              <div style={{
                fontFamily: "'SF Mono','Fira Code',monospace", fontSize: 11,
                letterSpacing: "1.5px", textTransform: "uppercase", color: c.text3, marginBottom: 6,
              }}>
                Recent Activity
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: c.text, letterSpacing: "-0.3px" }}>
                Your latest matches &amp; actions
              </div>
            </div>
            <button
              onClick={() => navigate("/investor-matching")}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                height: 34, padding: "0 14px", borderRadius: 8,
                background: "transparent", border: `1px solid ${c.border}`,
                color: c.text2, fontSize: 13, fontFamily: "'Inter',sans-serif",
                cursor: "pointer", fontWeight: 500,
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = c.borderHi}
              onMouseLeave={e => e.currentTarget.style.borderColor = c.border}
            >
              View All <ArrowIcon />
            </button>
          </div>

          {/* Activity rows */}
          {[
            { name: "NovaSynth AI",     stage: "Series A · Deep Tech",   pct: "94%", time: "2h ago",   accent: "#6366f1" },
            { name: "GreenLoop Energy", stage: "Seed · CleanTech",       pct: "87%", time: "5h ago",   accent: "#10b981" },
            { name: "MediScan Pro",     stage: "Pre-seed · HealthTech",  pct: "81%", time: "Yesterday", accent: "#8b5cf6" },
            { name: "FinStack Labs",    stage: "Series B · FinTech",     pct: "78%", time: "2d ago",   accent: "#f59e0b" },
          ].map((row, i) => (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 16px", borderRadius: 10, marginBottom: 8,
                background: c.tag, border: `1px solid ${c.border}`,
                cursor: "pointer", transition: "background .15s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = c.hover}
              onMouseLeave={e => e.currentTarget.style.background = c.tag}
              onClick={() => navigate("/investor-matching")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 9,
                  background: `${row.accent}15`, border: `1px solid ${row.accent}25`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700, color: row.accent, flexShrink: 0,
                }}>
                  {row.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 2 }}>{row.name}</div>
                  <div style={{ fontSize: 11, color: c.text3, fontFamily: "'SF Mono','Fira Code',monospace" }}>{row.stage}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{
                  padding: "3px 10px", borderRadius: 100,
                  background: `${row.accent}12`, border: `1px solid ${row.accent}30`,
                  fontSize: 13, fontWeight: 700, color: row.accent,
                }}>
                  {row.pct}
                </div>
                <div style={{
                  fontSize: 11, fontFamily: "'SF Mono','Fira Code',monospace",
                  color: c.text3, minWidth: 60, textAlign: "right",
                }}>
                  {row.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ position: "relative", zIndex: 2, borderTop: `1px solid ${c.border}` }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto", padding: "28px 32px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: c.text, letterSpacing: "-0.3px" }}>FundIQ</div>
            <div style={{ fontSize: 12, color: c.text3, marginTop: 4 }}>Raise Smarter. Invest Sharper.</div>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Platform", "Pricing", "Blog", "Privacy"].map(l => (
              <a key={l} href="#" style={{ fontSize: 13, color: c.text3, textDecoration: "none" }}>{l}</a>
            ))}
          </div>
          <div style={{ fontFamily: "'SF Mono','Fira Code',monospace", fontSize: 12, color: c.text3 }}>
            © 2025 FundIQ
          </div>
        </div>
      </footer>

      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}