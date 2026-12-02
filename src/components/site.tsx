import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MessageCircle, Phone, Menu as MenuIcon, X, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { useLang, type Lang } from "@/lib/i18n";
import { HERO_IMG, AFGHANI_IMG } from "@/lib/menu-data";

export const PHONE = "0789814740";
export const WA = "https://wa.me/93789814740";
export const TEL = "tel:+93789814740";
export const EMAIL = "bawarbiryani@gmail.com";

/* ---------- scroll reveal ---------- */
export function Reveal({ children, d = 0, kind = "", className = "" }: { children: ReactNode; d?: number; kind?: "l" | "r" | "pop" | ""; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<0 | 1 | 2>(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      setS(2);
      return;
    }
    setS(1);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setS(2);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const k = kind ? ` rv-${kind}` : "";
  const cls = s === 0 ? "" : s === 1 ? `rv${k}` : `rv${k} in`;
  return (
    <div ref={ref} className={`${cls} ${className}`.trim()} style={{ ["--d" as string]: `${d}s` }}>
      {children}
    </div>
  );
}

/* ---------- buttons & small pieces ---------- */
export function WhatsAppButton({ label, className = "", href }: { label?: string | undefined; className?: string | undefined; href?: string | undefined }) {
  const { tr } = useLang();
  return (
    <a href={href ?? WA} target="_blank" rel="noreferrer" className={`btn btn-wa ${className}`}>
      <MessageCircle />
      {label ?? tr("Order on WhatsApp", "په واټساپ امر وکړئ", "سفارش در واتساپ")}
    </a>
  );
}

export function CallButton({ className = "" }: { className?: string | undefined }) {
  const { tr } = useLang();
  return (
    <a href={TEL} className={`btn btn-ghost ${className}`}>
      <Phone />
      {tr("Call", "زنګ", "تماس")} <span className="ltr">{PHONE}</span>
    </a>
  );
}

export function Pending({ children }: { children?: ReactNode }) {
  const { tr } = useLang();
  return <span className="pending">{children ?? tr("Confirmation required", "تایید ته اړتیا", "نیاز به تایید")}</span>;
}

export function SectionTitle({ title, sub }: { title: string; sub?: string | undefined }) {
  return (
    <div className="sec-head">
      <h2 className="sec-title disp">{title}</h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: string; sub?: string | undefined; children?: ReactNode }) {
  return (
    <section className="phero">
      <div className="hero-bg">
        <div className="pattern" />
        <div className="glow glow-a" />
      </div>
      <div className="phero-plate a"><img src={HERO_IMG} alt="" width={420} height={420} /></div>
      <div className="phero-plate b"><img src={AFGHANI_IMG} alt="" width={420} height={420} /></div>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="disp">{title}</h1>
        {sub && <p className="phero-sub">{sub}</p>}
        {children && <div className="phero-cta">{children}</div>}
      </div>
      <div className="phero-wave" />
    </section>
  );
}

export function Marquee() {
  const items = ["خوند", "باور", "مینه", "Taste", "Trust", "Love", "Bawar Biryani", "باور بریاني", "Kabul"];
  const row = (
    <div style={{ display: "flex" }}>
      {items.map((x, i) => (
        <span key={x} className="marq-item" style={{ paddingInlineEnd: 28 }}>
          <span className={i % 3 === 0 ? "gold" : ""}>{x}</span>
          <span className="star">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marq" aria-hidden="true">
      <div className="marq-track">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ---------- header ---------- */
const LANGS: { k: Lang; l: string }[] = [
  { k: "ps", l: "پښتو" },
  { k: "fa", l: "دری" },
  { k: "en", l: "EN" },
];

export function Header() {
  const { tr, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const nav = [
    { to: "/menu", l: tr("Menu", "مینو", "منو") },
    { to: "/catering", l: tr("Catering", "کیټرینګ", "کترینگ") },
    { to: "/branches", l: tr("Branches", "څانګې", "شعبات") },
    { to: "/story", l: tr("Our Story", "زموږ کیسه", "داستان ما") },
    { to: "/contact", l: tr("Contact", "اړیکه", "تماس") },
  ] as const;
  return (
    <header className={`hdr ${scrolled || open ? "scrolled" : ""}`}>
      <div className="hdr-in">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">ب</span>
          <span className="logo-text">
            <b>Bawar Biryani</b>
            <small>باور بریاني</small>
          </span>
        </Link>
        <nav className="nav">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeProps={{ className: "active" }}>{n.l}</Link>
          ))}
        </nav>
        <div className="hdr-tools">
          <div className="lang">
            {LANGS.map((x) => (
              <button key={x.k} onClick={() => setLang(x.k)} className={lang === x.k ? "on" : ""}>{x.l}</button>
            ))}
          </div>
          <a href={WA} target="_blank" rel="noreferrer" className="hdr-order">
            <MessageCircle /> {tr("Order", "امر", "سفارش")}
          </a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="burger">
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <div className="drawer">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeProps={{ className: "active" }}>{n.l}</Link>
          ))}
        </div>
      )}
    </header>
  );
}

/* ---------- footer ---------- */
export function Footer() {
  const { tr } = useLang();
  return (
    <>
      <footer className="foot">
        <div className="wrap">
          <div className="foot-top">
            <h3 className="disp">
              {tr("Hungry?", "وږي یاست؟", "گرسنه هستید؟")}
              <span>{tr("Message us now.", "همدا اوس پیغام راکړئ.", "همین حالا پیام دهید.")}</span>
            </h3>
            <WhatsAppButton />
          </div>
          <div className="foot-grid">
            <div>
              <Link to="/" className="logo">
                <span className="logo-mark">ب</span>
                <span className="logo-text"><b>Bawar Biryani</b><small>باور بریاني</small></span>
              </Link>
              <p className="foot-slogan">خوند، باور او مینه</p>
              <p className="foot-tag">TASTE • TRUST • LOVE</p>
            </div>
            <div className="foot-col">
              <h4>{tr("Contact", "اړیکه", "تماس")}</h4>
              <a href={TEL}><Phone /><span className="ltr">{PHONE}</span></a>
              <a href={`mailto:${EMAIL}`}><Mail />{EMAIL}</a>
              <span style={{ display: "inline-flex", gap: 9, alignItems: "center" }}><MapPin style={{ width: 16, height: 16 }} />{tr("Kabul, Afghanistan", "کابل، افغانستان", "کابل، افغانستان")}</span>
            </div>
            <div className="foot-col">
              <h4>{tr("Explore", "وګورئ", "ببینید")}</h4>
              <Link to="/menu">{tr("Menu", "مینو", "منو")}</Link>
              <Link to="/catering">{tr("Catering", "کیټرینګ", "کترینگ")}</Link>
              <Link to="/branches">{tr("Branches", "څانګې", "شعبات")}</Link>
              <Link to="/story">{tr("Our Story", "زموږ کیسه", "داستان ما")}</Link>
            </div>
            <div className="foot-col">
              <h4>{tr("Follow", "تعقیب", "دنبال کنید")}</h4>
              <span>Facebook · Instagram · TikTok</span>
              <span className="ltr" style={{ color: "var(--gold-2)", fontWeight: 800 }}>@bawar.biryani</span>
            </div>
          </div>
          <p className="foot-copy">© Bawar Biryani · Kabul</p>
        </div>
      </footer>
      <div className="mbar-space" />
    </>
  );
}

export function MobileBar() {
  const { tr } = useLang();
  return (
    <div className="mbar">
      <a href={TEL} aria-label="Call" className="call"><Phone /></a>
      <a href={WA} target="_blank" rel="noreferrer" className="wa">
        <MessageCircle /> {tr("Order on WhatsApp", "په واټساپ امر", "سفارش واتساپ")}
      </a>
    </div>
  );
}

export function FloatingWA() {
  return (
    <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fab">
      <MessageCircle />
    </a>
  );
}

/* ---------- dish card ---------- */
export function DishCard({ img, name, desc, tag, price, was }: { img: string; name: string; desc: string; tag?: string | undefined; price?: string | undefined; was?: string | undefined }) {
  const { tr } = useLang();
  return (
    <article className="dish">
      <div className="dish-img"><img src={img} alt={name} loading="lazy" width={224} height={224} /></div>
      <div className="dish-body">
        <div className="dish-top">
          <h3 className="dish-name disp">{name}</h3>
          {tag && <span className="chip">{tag}</span>}
        </div>
        <p className="dish-desc">{desc}</p>
        <div className="dish-foot">
          {price ? (
            <div>
              <p className="dish-price">{price}<small>AFN</small>{was && <s>{was}</s>}</p>
              <div className="dish-pend"><Pending>{tr("Promo – confirmation required", "تخفیف – تایید ته اړتیا", "تخفیف – نیاز به تایید")}</Pending></div>
            </div>
          ) : (
            <p className="dish-ask">{tr("Price on request", "بیه پوښتنه کړئ", "قیمت را بپرسید")}</p>
          )}
          <a href={WA} target="_blank" rel="noreferrer" className="order-dot" aria-label={tr("Order", "امر", "سفارش")}>
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

/* wrapper used by every route: gives the whole site its scope class */
export function Shell({ children }: { children: ReactNode }) {
  return <div className="bb">{children}</div>;
}
