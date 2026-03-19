import { useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext";

const DARK  = {
  bg:"#000", bgCard:"#0a0a0a", text:"#fff",
  text2:"rgba(255,255,255,0.52)", text3:"rgba(255,255,255,0.26)",
  border:"rgba(255,255,255,0.08)", borderHi:"rgba(255,255,255,0.20)",
  grid:"rgba(255,255,255,0.045)", navBg:"rgba(0,0,0,0.72)",
  togBg:"rgba(255,255,255,0.07)", togBd:"rgba(255,255,255,0.12)",
  btnFill:"#fff", btnFillFg:"#000", green:"#22c55e",
};
const LIGHT = {
  bg:"#fff", bgCard:"#fafafa", text:"#0a0a0a",
  text2:"rgba(0,0,0,0.50)", text3:"rgba(0,0,0,0.28)",
  border:"rgba(0,0,0,0.07)", borderHi:"rgba(0,0,0,0.18)",
  grid:"rgba(0,0,0,0.048)", navBg:"rgba(255,255,255,0.82)",
  togBg:"rgba(0,0,0,0.05)", togBd:"rgba(0,0,0,0.10)",
  btnFill:"#0a0a0a", btnFillFg:"#fff", green:"#16a34a",
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const c = theme === "dark" ? DARK : LIGHT;

  /* ── Logout → DELETE session → /login ── */
  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST", credentials: "include",
    });
    navigate("/login");
  };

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

  return (
    <div style={{ minHeight:"100vh", background:c.bg, color:c.text, fontFamily:"'Inter',sans-serif", position:"relative" }}>

      {/* Grid background */}
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        backgroundImage:`linear-gradient(${c.grid} 1px,transparent 1px),linear-gradient(90deg,${c.grid} 1px,transparent 1px)`,
        backgroundSize:"80px 80px" }}/>

      {/* NAVBAR */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, height:64,
        display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px",
        background:c.navBg, borderBottom:`1px solid ${c.border}`,
        backdropFilter:"blur(14px)", WebkitBackdropFilter:"blur(14px)" }}>
        {/* Logo → home */}
        <button onClick={() => navigate("/")} style={{ display:"flex", alignItems:"center", gap:9, background:"none", border:"none", color:c.text, cursor:"pointer", padding:0 }}>
          <div style={{ width:20, height:20, clipPath:"polygon(50% 0%,100% 100%,0% 100%)", background:c.text }}/>
          <span style={{ fontSize:17, fontWeight:700, letterSpacing:"-0.3px" }}>FundIQ</span>
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <button onClick={() => setTheme(t => t==="dark" ? "light" : "dark")}
            style={{ width:36, height:36, borderRadius:8, background:c.togBg, border:`1px solid ${c.togBd}`,
              display:"flex", alignItems:"center", justifyContent:"center", color:c.text, cursor:"pointer" }}>
            {theme==="dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          {/* Logout → handleLogout → /login */}
          <button onClick={handleLogout}
            style={{ height:36, padding:"0 16px", borderRadius:8, fontSize:13.5, fontWeight:500,
              fontFamily:"'Inter',sans-serif", color:c.text, background:"transparent",
              border:`1px solid ${c.border}`, cursor:"pointer" }}>
            Log Out
          </button>
        </div>
      </nav>

      {/* BODY */}
      <div style={{ position:"relative", zIndex:2, minHeight:"100vh",
        display:"flex", flexDirection:"column", alignItems:"center",
        justifyContent:"center", paddingTop:64, padding:"100px 24px 60px" }}>

        <div style={{ textAlign:"center", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'SF Mono','Fira Code',monospace", fontSize:11,
            letterSpacing:"1.8px", textTransform:"uppercase", color:c.text3,
            marginBottom:16, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
            <span style={{ width:16, height:1, background:c.text3, display:"block" }}/>
            Dashboard
            <span style={{ width:16, height:1, background:c.text3, display:"block" }}/>
          </div>

          <h1 style={{ fontSize:"clamp(32px,4vw,52px)", fontWeight:800,
            letterSpacing:"-2px", lineHeight:1.06, color:c.text, marginBottom:16 }}>
            Welcome back.
          </h1>
          <p style={{ fontSize:16, color:c.text2, lineHeight:1.75, marginBottom:40 }}>
            You're signed in. Your investor matches, viability scores, and deal flow will appear here.
          </p>

          {/* Stat cards */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:40 }}>
            {[["82","Viability Score"],["3","Investor Matches"],["94%","Match Accuracy"]].map(([val, label]) => (
              <div key={label} style={{ background:c.bgCard,
                border:`1px solid ${c.border}`, borderRadius:12, padding:"24px 16px" }}>
                <div style={{ fontSize:28, fontWeight:800, letterSpacing:"-1px",
                  color: label === "Viability Score" ? c.green : c.text, marginBottom:4 }}>{val}</div>
                <div style={{ fontSize:11, color:c.text3, fontFamily:"'SF Mono','Fira Code',monospace" }}>{label}</div>
              </div>
            ))}
          </div>

          <p style={{ fontSize:12, color:c.text3, fontFamily:"'SF Mono','Fira Code',monospace" }}>
            More features coming soon · FundIQ v1
          </p>
        </div>
      </div>
    </div>
  );
}