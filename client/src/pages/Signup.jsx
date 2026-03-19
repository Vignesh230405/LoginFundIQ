import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext";

/* ─── ICONS ─── */
const IconEye = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconEyeOff = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);
const IconMail = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);
const IconLock = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconGoogle = () => (
  <svg width="17" height="17" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);
const IconLinkedIn = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="#0A66C2">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

/* ─── TOKENS ─── */
const DARK = {
  bg:"#000", bgCard:"#0a0a0a",
  border:"rgba(255,255,255,0.08)", borderHi:"rgba(255,255,255,0.20)",
  text:"#fff", text2:"rgba(255,255,255,0.52)", text3:"rgba(255,255,255,0.26)",
  navBg:"rgba(0,0,0,0.72)", grid:"rgba(255,255,255,0.045)",
  hover:"rgba(255,255,255,0.04)", btnFill:"#fff", btnFillFg:"#000",
  togBg:"rgba(255,255,255,0.07)", togBd:"rgba(255,255,255,0.12)",
  input:"rgba(255,255,255,0.04)", inputBd:"rgba(255,255,255,0.10)", inputFocus:"rgba(255,255,255,0.22)",
  errorBg:"rgba(239,68,68,0.08)", errorBd:"rgba(239,68,68,0.25)", errorText:"#f87171",
};
const LIGHT = {
  bg:"#fff", bgCard:"#fafafa",
  border:"rgba(0,0,0,0.07)", borderHi:"rgba(0,0,0,0.18)",
  text:"#0a0a0a", text2:"rgba(0,0,0,0.50)", text3:"rgba(0,0,0,0.28)",
  navBg:"rgba(255,255,255,0.82)", grid:"rgba(0,0,0,0.048)",
  hover:"rgba(0,0,0,0.03)", btnFill:"#0a0a0a", btnFillFg:"#fff",
  togBg:"rgba(0,0,0,0.05)", togBd:"rgba(0,0,0,0.10)",
  input:"rgba(0,0,0,0.02)", inputBd:"rgba(0,0,0,0.10)", inputFocus:"rgba(0,0,0,0.22)",
  errorBg:"rgba(239,68,68,0.06)", errorBd:"rgba(239,68,68,0.20)", errorText:"#dc2626",
};

export default function Signup() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [confirm,   setConfirm]   = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [showConf,  setShowConf]  = useState(false);
  const [focus,     setFocus]     = useState(null);
  const [hov,       setHov]       = useState(null);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");

  const c = theme === "dark" ? DARK : LIGHT;

  /* ── Signup handler → POST /api/auth/register → /dashboard ── */
  const handleSignup = async () => {
    setError("");
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      setError("All fields are required."); return;
    }
    if (password !== confirm) {
      setError("Passwords do not match."); return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters."); return;
    }
    setLoading(true);
    try {
      const res  = await fetch("http://localhost:5000/api/auth/register", {
        method:      "POST",
        headers:     { "Content-Type": "application/json" },
        credentials: "include",
        body:        JSON.stringify({ firstName, lastName, email, password }),
      });
      const data = await res.json();
      if (!data.success) { setError(data.message || "Registration failed."); return; }
      navigate("/dashboard");
    } catch {
      setError("Network error — please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ── Style helpers ── */
  const inp = (f, extra = {}) => ({
    width:"100%", height:46, background:c.input,
    border:`1px solid ${focus===f ? c.inputFocus : c.inputBd}`,
    borderRadius:8, color:c.text, fontFamily:"'Inter',sans-serif",
    fontSize:14, padding:"0 14px", outline:"none",
    transition:"border-color .2s", boxSizing:"border-box", ...extra,
  });
  const inpIcon = (f) => ({ ...inp(f), paddingLeft:40 });
  const icoWrap = {
    position:"absolute", left:13, top:"50%", transform:"translateY(-50%)",
    color:c.text3, display:"flex", alignItems:"center", pointerEvents:"none",
  };
  const socialBtn = (id) => ({
    display:"flex", alignItems:"center", justifyContent:"center", gap:9,
    height:46, borderRadius:8,
    border:`1px solid ${hov===id ? c.borderHi : c.border}`,
    background: hov===id ? c.hover : "transparent",
    color:c.text, fontFamily:"'Inter',sans-serif", fontSize:14, fontWeight:500,
    cursor:"pointer", transition:"background .15s, border-color .15s", width:"100%",
  });
  const lbl = {
    fontSize:12, fontWeight:500, color:c.text3, marginBottom:6,
    display:"block", fontFamily:"'Inter',sans-serif", letterSpacing:"0.3px",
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

  const GridBg = () => (
    <>
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        backgroundImage:`linear-gradient(${c.grid} 1px,transparent 1px),linear-gradient(90deg,${c.grid} 1px,transparent 1px)`,
        backgroundSize:"80px 80px" }}/>
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        background:`linear-gradient(to bottom,${c.bg} 0%,transparent 10%,transparent 55%,${c.bg} 100%),
                   linear-gradient(to right,${c.bg} 0%,transparent 6%,transparent 94%,${c.bg} 100%)` }}/>
      <div style={{ position:"fixed", top:"40%", left:"-5%", right:"-5%", bottom:"-5%",
        zIndex:0, pointerEvents:"none",
        background:`linear-gradient(to right,#0a2a3a 0%,#0a4a52 8%,#006655 16%,#1a8a3a 28%,#5aa800 38%,#c8d800 45%,#d8e000 50%,#c0c800 55%,#d08000 62%,#c85000 72%,#aa2000 84%,#6a0a00 92%,#3a0000 100%)`,
        WebkitMaskImage:"linear-gradient(to bottom,transparent 0%,rgba(0,0,0,0.2) 20%,rgba(0,0,0,0.5) 50%,black 100%)",
        maskImage:"linear-gradient(to bottom,transparent 0%,rgba(0,0,0,0.2) 20%,rgba(0,0,0,0.5) 50%,black 100%)",
        opacity: theme==="dark" ? 0.45 : 0.12 }}/>
    </>
  );

  return (
    <div style={{ minHeight:"100vh", background:c.bg, color:c.text, fontFamily:"'Inter',sans-serif", position:"relative", overflowX:"hidden" }}>
      <GridBg />

      {/* NAVBAR */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, height:64,
        display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px",
        background:c.navBg, borderBottom:`1px solid ${c.border}`,
        backdropFilter:"blur(14px)", WebkitBackdropFilter:"blur(14px)" }}>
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
          {/* Log In CTA */}
          <button onClick={() => navigate("/login")}
            style={{ height:36, padding:"0 16px", borderRadius:8, fontSize:13.5, fontWeight:500,
              fontFamily:"'Inter',sans-serif", color:c.text, background:"transparent",
              border:`1px solid ${c.borderHi}`, cursor:"pointer" }}>
            Log In
          </button>
        </div>
      </nav>

      {/* PAGE BODY */}
      <div style={{ position:"relative", zIndex:2, minHeight:"100vh", display:"flex",
        alignItems:"center", justifyContent:"center", paddingTop:64, paddingBottom:40 }}>
        <div style={{ display:"flex", alignItems:"center", width:"100%", maxWidth:960, padding:"0 24px" }}>

          {/* LEFT — branding */}
          <div style={{ flex:1, paddingRight:72 }}>
            <div style={{ fontFamily:"'SF Mono','Fira Code',monospace", fontSize:11,
              letterSpacing:"1.8px", textTransform:"uppercase", color:c.text3,
              marginBottom:16, display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ width:16, height:1, background:c.text3, display:"block" }}/>
              Get Started
            </div>
            <h1 style={{ fontSize:"clamp(32px,3.5vw,50px)", fontWeight:800,
              letterSpacing:"-2px", lineHeight:1.06, color:c.text, marginBottom:14 }}>
              Join the intelligence<br/>layer.
            </h1>
            <p style={{ fontSize:15, color:c.text2, lineHeight:1.75, maxWidth:320 }}>
              Connect with the right investors or discover your next portfolio company — powered by AI.
            </p>
            <div style={{ marginTop:36, display:"flex", gap:24 }}>
              {[["12K+","Startups"],["3,800+","Investors"],["$2.4B","Facilitated"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontSize:22, fontWeight:800, letterSpacing:"-1px", color:c.text }}>{n}</div>
                  <div style={{ fontSize:11, color:c.text3, marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — signup card */}
          <div style={{ width:420, flexShrink:0, background:c.bgCard,
            border:`1px solid ${c.border}`, borderRadius:16, padding:"36px 36px 32px" }}>

            <div style={{ marginBottom:24 }}>
              <h2 style={{ fontSize:22, fontWeight:800, letterSpacing:"-0.8px", color:c.text, marginBottom:6 }}>Create account</h2>
              <p style={{ fontSize:13.5, color:c.text2 }}>
                Already have one?{" "}
                {/* Sign in → /login */}
                <button onClick={() => navigate("/login")}
                  style={{ background:"none", border:"none", color:c.text, fontWeight:600,
                    cursor:"pointer", fontSize:13.5, textDecoration:"underline", textUnderlineOffset:3, padding:0 }}>
                  Sign in
                </button>
              </p>
            </div>

            {/* Social signup */}
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
              <button style={socialBtn("g-up")} onMouseEnter={() => setHov("g-up")} onMouseLeave={() => setHov(null)}>
                <IconGoogle /> Sign up with Google
              </button>
              <button style={socialBtn("li-up")} onMouseEnter={() => setHov("li-up")} onMouseLeave={() => setHov(null)}>
                <IconLinkedIn /> Sign up with LinkedIn
              </button>
            </div>

            {/* OR divider */}
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
              <div style={{ flex:1, height:1, background:c.border }}/>
              <span style={{ fontFamily:"'SF Mono','Fira Code',monospace", fontSize:11, color:c.text3, letterSpacing:"1px" }}>OR</span>
              <div style={{ flex:1, height:1, background:c.border }}/>
            </div>

            {/* Error banner */}
            {error && (
              <div style={{ marginBottom:16, padding:"11px 14px",
                background:c.errorBg, border:`1px solid ${c.errorBd}`, borderRadius:8 }}>
                <p style={{ fontSize:13, color:c.errorText, margin:0, lineHeight:1.5 }}>{error}</p>
              </div>
            )}

            {/* Name row */}
            <div style={{ display:"flex", gap:10, marginBottom:14 }}>
              <div style={{ flex:1 }}>
                <label style={lbl}>First name</label>
                <input type="text" placeholder="Jane" value={firstName}
                  onChange={e => { setFirstName(e.target.value); setError(""); }}
                  style={inp("fn")} onFocus={() => setFocus("fn")} onBlur={() => setFocus(null)}/>
              </div>
              <div style={{ flex:1 }}>
                <label style={lbl}>Last name</label>
                <input type="text" placeholder="Smith" value={lastName}
                  onChange={e => { setLastName(e.target.value); setError(""); }}
                  style={inp("ln")} onFocus={() => setFocus("ln")} onBlur={() => setFocus(null)}/>
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom:14 }}>
              <label style={lbl}>Email address</label>
              <div style={{ position:"relative" }}>
                <span style={icoWrap}><IconMail /></span>
                <input type="email" placeholder="you@company.com" value={email}
                  onChange={e => { setEmail(e.target.value); setError(""); }}
                  style={inpIcon("em")} onFocus={() => setFocus("em")} onBlur={() => setFocus(null)}/>
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom:14 }}>
              <label style={lbl}>Password</label>
              <div style={{ position:"relative" }}>
                <span style={icoWrap}><IconLock /></span>
                <input type={showPass ? "text" : "password"} placeholder="Min. 8 characters" value={password}
                  onChange={e => { setPassword(e.target.value); setError(""); }}
                  style={{ ...inpIcon("pw"), paddingRight:42 }}
                  onFocus={() => setFocus("pw")} onBlur={() => setFocus(null)}/>
                <button onClick={() => setShowPass(p => !p)}
                  style={{ position:"absolute", right:13, top:"50%", transform:"translateY(-50%)",
                    background:"none", border:"none", color:c.text3, cursor:"pointer", display:"flex", padding:0 }}>
                  {showPass ? <IconEyeOff /> : <IconEye />}
                </button>
              </div>
            </div>

            {/* Confirm password */}
            <div style={{ marginBottom:24 }}>
              <label style={lbl}>Confirm password</label>
              <div style={{ position:"relative" }}>
                <span style={icoWrap}><IconLock /></span>
                <input type={showConf ? "text" : "password"} placeholder="Re-enter password" value={confirm}
                  onChange={e => { setConfirm(e.target.value); setError(""); }}
                  style={{ ...inpIcon("cf"), paddingRight:42 }}
                  onFocus={() => setFocus("cf")} onBlur={() => setFocus(null)}/>
                <button onClick={() => setShowConf(p => !p)}
                  style={{ position:"absolute", right:13, top:"50%", transform:"translateY(-50%)",
                    background:"none", border:"none", color:c.text3, cursor:"pointer", display:"flex", padding:0 }}>
                  {showConf ? <IconEyeOff /> : <IconEye />}
                </button>
              </div>
            </div>

            {/* Submit → handleSignup → /dashboard */}
            <button onClick={handleSignup} disabled={loading}
              style={{ width:"100%", height:48, borderRadius:100,
                background: loading ? (theme==="dark" ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.25)") : c.btnFill,
                color:c.btnFillFg, border:"none", fontFamily:"'Inter',sans-serif",
                fontSize:15, fontWeight:600, cursor: loading ? "not-allowed" : "pointer",
                transition:"opacity .2s, background .2s",
                display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = ".86"; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}>
              {loading ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                    style={{ animation:"spin .8s linear infinite" }}>
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                  </svg>
                  Creating account…
                </>
              ) : "Create Account"}
            </button>
            <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

            <p style={{ marginTop:14, fontSize:11.5, color:c.text3, textAlign:"center", lineHeight:1.6 }}>
              By signing up you agree to our{" "}
              <span style={{ color:c.text2, cursor:"pointer" }}>Terms of Service</span>{" "}and{" "}
              <span style={{ color:c.text2, cursor:"pointer" }}>Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ position:"relative", zIndex:2, borderTop:`1px solid ${c.border}` }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 32px",
          display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:c.text, letterSpacing:"-0.3px" }}>FundIQ</div>
            <div style={{ fontSize:12, color:c.text3, marginTop:4 }}>Raise Smarter. Invest Sharper.</div>
          </div>
          <div style={{ display:"flex", gap:24 }}>
            {["Platform","Pricing","Blog","Privacy"].map(l => (
              <a key={l} href="#" style={{ fontSize:13, color:c.text3, textDecoration:"none" }}>{l}</a>
            ))}
          </div>
          <div style={{ fontFamily:"'SF Mono','Fira Code',monospace", fontSize:12, color:c.text3 }}>© 2025 FundIQ</div>
        </div>
      </footer>
    </div>
  );
}