import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { CartProvider } from "@/components/cart-provider";
import { AIWidget } from "@/components/ai-widget";
export const metadata:Metadata={title:"Aaliyah’s Grace",description:"Luxury skincare, haircare, body care and kids essentials."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><CartProvider><nav className="nav"><div className="container nav-inner"><Link href="/" className="brand"><div className="logo">AG</div><div><strong>Aaliyah’s Grace</strong><span style={{display:"block",color:"var(--muted)",fontSize:".76rem"}}>Grace in Every Shade</span></div></Link><div className="links"><Link href="/shop">Shop</Link><Link href="/kids">Kids</Link><Link href="/account">Account</Link><Link href="/dashboard">Dashboard</Link><Link href="/delivery">Delivery</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div><Link href="/shop" className="ghost">Shop</Link></div></nav>{children}<AIWidget/><footer className="footer"><div className="container"><strong>Aaliyah’s Grace</strong><p>© 2026 Aaliyah’s Grace. Grace in Every Shade.</p></div></footer></CartProvider></body></html>}

const YOUTUBE_VIDEO_ID = "https://www.youtube.com/watch?v=KFMYx1TibeQ&list=RDKFMYx1TibeQ&start_radio=1";

export function SplashScreen() {
  const [entered, setEntered] = useState(false);
  const [started, setStarted] = useState(false);

  const youtubeSrc = useMemo(() => {
    if (!started || YOUTUBE_VIDEO_ID === "REPLACE_WITH_YOUTUBE_VIDEO_ID") return "";
    const params = new URLSearchParams({
      autoplay: "1",
      loop: "1",
      playlist: YOUTUBE_VIDEO_ID,
      controls: "0",
      modestbranding: "1",
      rel: "0",
      playsinline: "1",
    });

    return `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?${params.toString()}`;
  }, [started]);

  function enterSite() {
    setStarted(true);

    // Fade the splash away shortly after starting the player.
    setTimeout(() => {
      setEntered(true);
    }, 900);
  }

  if (entered) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 18%, rgba(168,85,247,.48), transparent 30%), radial-gradient(circle at 75% 80%, rgba(239,68,68,.28), transparent 34%), #05010b",
        color: "white",
        textAlign: "center",
        padding: 24,
        transition: "opacity .8s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 420,
          height: 420,
          borderRadius: "999px",
          background: "linear-gradient(135deg, rgba(124,58,237,.35), rgba(239,68,68,.25))",
          filter: "blur(90px)",
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            width: 118,
            height: 118,
            margin: "0 auto 26px",
            borderRadius: 36,
            display: "grid",
            placeItems: "center",
            background: "linear-gradient(135deg,#7c3aed,#d946ef,#ef4444)",
            boxShadow: "0 0 95px rgba(217,70,239,.7)",
            fontWeight: 900,
            fontSize: 40,
            letterSpacing: "-0.08em",
          }}
        >
          AG
        </div>

        <p
          style={{
            margin: "0 0 12px",
            color: "#fecaca",
            letterSpacing: ".35em",
            textTransform: "uppercase",
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          Luxury Beauty House
        </p>

        <h1
          style={{
            fontSize: "clamp(3.3rem, 9vw, 7.5rem)",
            lineHeight: 0.88,
            margin: 0,
            letterSpacing: "-0.08em",
            fontWeight: 950,
          }}
        >
          Aaliyah’s Grace
        </h1>

        <p style={{ color: "#d8c7ef", fontSize: 18, marginTop: 18 }}>
          Grace in Every Shade
        </p>

        <button
          onClick={enterSite}
          style={{
            marginTop: 34,
            border: 0,
            borderRadius: 999,
            padding: "16px 38px",
            color: "white",
            background: "linear-gradient(90deg,#7c3aed,#d946ef,#ef4444)",
            fontWeight: 900,
            cursor: "pointer",
            boxShadow: "0 22px 70px rgba(217,70,239,.35)",
          }}
        >
          Enter
        </button>

        {YOUTUBE_VIDEO_ID === "REPLACE_WITH_YOUTUBE_VIDEO_ID" && (
          <p style={{ maxWidth: 520, margin: "22px auto 0", color: "#fca5a5", fontSize: 13 }}>
            Add your YouTube video ID inside <strong>components/splash-screen.tsx</strong>.
          </p>
        )}
      </div>

      {youtubeSrc && (
        <iframe
          width="1"
          height="1"
          src={youtubeSrc}
          title="Aaliyah’s Grace intro music"
          allow="autoplay; encrypted-media"
          style={{
            position: "absolute",
            left: -9999,
            top: -9999,
            opacity: 0,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}

