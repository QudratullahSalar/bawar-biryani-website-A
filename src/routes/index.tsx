import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Flame, MapPin, MessageCircle, Quote, Smile, Utensils } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CATS, DISHES, BRANCHES, HERO_IMG, DEG_IMG } from "@/lib/menu-data";
import { WhatsAppButton, CallButton, DishCard, Pending, SectionTitle, Reveal, Marquee, WA } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bawar Biryani — Taste • Trust • Love | Kabul" },
      { name: "description", content: "Steaming chicken, Afghani and Mumbai-style biryani in Kabul. Order on WhatsApp 0789814740." },
      { property: "og:title", content: "Bawar Biryani — Taste • Trust • Love" },
      { property: "og:description", content: "Biryani restaurant and catering in Kabul. Order on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const SLIDE_MS = 5500;
const SPARKS = Array.from({ length: 14 }, (_, i) => ({
  x: `${(i * 37 + 8) % 100}%`,
  s: `${4 + ((i * 5) % 7)}px`,
  t: `${9 + ((i * 3) % 8)}s`,
  w: `${-(i * 1.3)}s`,
  dx: `${((i % 5) - 2) * 24}px`,
}));
const STEAM = [
  { x: "26%", w: "0s" },
  { x: "42%", w: "1.8s" },
  { x: "58%", w: "3.2s" },
];

function Hero() {
  const { tr, rtl } = useLang();
  const slides = DISHES.filter((d) => d.cat === "chicken" || d.cat === "afghani" || d.cat === "mumbai" || d.cat === "family");
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const n = slides.length;

  useEffect(() => {
    if (hold) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % n), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [i, hold, n]);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ref.current?.style.setProperty("--sy", String(Math.min(window.scrollY, 900))));
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, []);

  const cur = slides[i] ?? slides[0];
  const go = (v: number) => setI((i + v + n) % n);
  const words = ["خوند،", "باور", "او", "مینه"];

  return (
    <section className="hero" ref={ref}>
      <div className="hero-bg">
        <div className="pattern" />
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        {SPARKS.map((p, k) => (
          <span key={k} className="spark" style={{ ["--x" as string]: p.x, ["--s" as string]: p.s, ["--t" as string]: p.t, ["--w" as string]: p.w, ["--dx" as string]: p.dx }} />
        ))}
      </div>

      <div className="wrap" style={{ position: "relative" }}>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-chip"><Flame /> {tr("Kabul's biryani house", "د کابل بریاني کور", "خانه بریانی کابل")}</p>
            <h1 className="mega">
              {words.map((w, k) => (
                <span key={w} className="w"><span style={{ ["--i" as string]: k }}>{w}</span>{" "}</span>
              ))}
            </h1>
            <p className="mega-sub">Taste • Trust • Love</p>
            <p className="hero-p">{tr("Slow-cooked, saffron-kissed biryani — cooked fresh in Kabul, ready for your table.", "ورو پخه، زعفراني بریاني — په کابل کې تازه پخه شوې، ستاسو د دسترخوان لپاره.", "بریانی آرام‌پز و زعفرانی — تازه در کابل پخته می‌شود، آماده برای سفره شما.")}</p>
            <div className="hero-cta">
              <WhatsAppButton />
              <Link to="/menu" className="btn btn-dark">
                <span>{tr("Explore menu", "مینو وګورئ", "دیدن منو")} <ArrowRight style={rtl ? { transform: "scaleX(-1)" } : {}} /></span>
              </Link>
            </div>
          </div>

          <div className="stage">
            <div className="stage-shadow" />
            <div className="plates">
              {slides.map((s, k) => (
                <div key={s.n[0]} className={`plate ${k === i ? "on" : ""}`}>
                  <img src={s.img} alt={s.n[0]} width={600} height={600} {...(k === 0 ? { fetchPriority: "high" as const } : {})} />
                </div>
              ))}
            </div>
            <div className="steam">
              {STEAM.map((s) => (
                <i key={s.x} style={{ ["--x" as string]: s.x, ["--w" as string]: s.w }} />
              ))}
            </div>
          </div>
        </div>

        {cur && (
          <div className="glass" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
            <div className="glass-body" key={i}>
              <div className="glass-top">
                <h2 className="glass-name disp">{tr(...cur.n)}</h2>
                {cur.tag && <span className="chip glass-tag">{tr(...cur.tag)}</span>}
              </div>
              <p className="glass-desc">{tr(...cur.d)}</p>
            </div>
            <div className="glass-foot">
              {cur.price ? (
                <span className="price-pill"><span className="price-coin">؋</span>{cur.price}{cur.was && <small>{cur.was}</small>}</span>
              ) : (
                <span className="price-pill ask"><span className="price-coin">؋</span>{tr("Ask price", "بیه وپوښتئ", "قیمت بپرسید")}</span>
              )}
              <div className="glass-ctrl">
                <button className="round-btn" aria-label="Previous" onClick={() => go(-1)}><ChevronLeft /></button>
                <button className="round-btn" aria-label="Next" onClick={() => go(1)}><ChevronRight /></button>
                <a href={WA} target="_blank" rel="noreferrer" className="glass-add"><MessageCircle /> {tr("Order", "امر", "سفارش")}</a>
              </div>
            </div>
            <div className={`bars ${hold ? "paused" : ""}`}>
              {slides.map((s, k) => (
                <button key={s.n[0]} aria-label={s.n[0]} className={k === i ? "on" : ""} style={{ ["--dur" as string]: `${SLIDE_MS}ms` }} onClick={() => setI(k)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Home() {
  const { tr } = useLang();
  const t = (x: [string, string, string]) => tr(...x);
  const steps = [
    { Ic: Utensils, n: "01", h: tr("Pick your plate", "خپل خواړه وټاکئ", "غذای خود را انتخاب کنید"), p: tr("Chicken, Afghani or Mumbai-style — browse the menu.", "چرګ، افغاني یا ممبۍ — مینو وګورئ.", "مرغ، افغانی یا بمبئی — منو را ببینید.") },
    { Ic: MessageCircle, n: "02", h: tr("Message us on WhatsApp", "په واټساپ پیغام راکړئ", "در واتساپ پیام دهید"), p: tr("Tell us what you'd like — we confirm details with you.", "راته ووایاست چې څه غواړئ — جزیات به تایید کړو.", "بگویید چه می‌خواهید — جزئیات را تایید می‌کنیم.") },
    { Ic: Smile, n: "03", h: tr("Enjoy fresh biryani", "تازه بریاني وخورئ", "از بریانی تازه لذت ببرید"), p: tr("Taste, trust and love in every spoonful.", "په هر ګوټ کې خوند، باور او مینه.", "در هر قاشق طعم، اعتماد و عشق.") },
  ];
  return (
    <>
      <Hero />

      {/* CATEGORIES */}
      <section className="cats sec">
        <div className="wrap">
          <Reveal><SectionTitle title={tr("Browse categories", "کټګورۍ وګورئ", "دسته‌بندی‌ها")} sub={tr("Real rice. Real spice. Zero shortcuts.", "اصلي وریجې. اصلي مساله. بې لنډې لارې.", "برنج اصل. ادویه اصل. بدون میان‌بر.")} /></Reveal>
          <div className="cat-row">
            {CATS.map((c, k) => (
              <Reveal key={c.k} d={k * 0.07} kind="pop">
                <Link to="/menu" className="cat">
                  <span className="cat-img"><img src={c.img} alt="" loading="lazy" width={142} height={142} /></span>
                  <span className="cat-name">{t(c.n)}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* BEST SELLERS */}
      <section className="sec sec-white" style={{ paddingTop: "clamp(64px,8vw,100px)" }}>
        <div className="wrap">
          <Reveal><SectionTitle title={tr("Best selling plates", "ډېر پلورل شوي خواړه", "پرفروش‌ترین غذاها")} sub={tr("The legends of the deg.", "د دیګ افسانې.", "افسانه‌های دیگ.")} /></Reveal>
          <div className="dish-grid">
            {DISHES.slice(0, 4).map((d, k) => (
              <Reveal key={d.n[0]} d={k * 0.1}>
                <DishCard img={d.img} name={t(d.n)} desc={t(d.d)} tag={d.tag ? t(d.tag) : undefined} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAMILY PACK */}
      <section className="sec sec-soft">
        <div className="wrap">
          <Reveal>
            <div className="promo">
              <div className="hero-bg"><div className="pattern" /></div>
              <div className="promo-copy">
                <Pending>{tr("Promotional – confirmation required", "تخفیف – تایید ته اړتیا", "تخفیف – نیاز به تایید")}</Pending>
                <h2 className="promo-title disp">{tr("Family Pack", "کورنۍ پکېج", "بسته فامیلی")}</h2>
                <p className="promo-text">{tr("1kg rice + 1kg chicken — feeds 6 to 7 people.", "۱ کیلو وریجې + ۱ کیلو چرګ — د ۶ تر ۷ کسانو لپاره.", "۱ کیلو برنج + ۱ کیلو مرغ — برای ۶ تا ۷ نفر.")}</p>
                <p className="promo-price"><b>2200</b><span>AFN</span><s>2500</s></p>
                <div className="promo-cta"><WhatsAppButton className="" label={tr("Order the family pack", "کورنۍ پکېج امر کړئ", "سفارش بسته فامیلی")} /></div>
              </div>
              <div className="promo-art">
                <div className="ring" />
                <img className="big" src={HERO_IMG} alt="" loading="lazy" width={640} height={640} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CATERING TEASER */}
      <section className="tease">
        <div className="tease-bg"><img src={DEG_IMG} alt="" loading="lazy" width={1600} height={1008} /></div>
        <div className="tease-shade" />
        <div className="wrap tease-in">
          <Reveal>
            <p className="eyebrow">{tr("Catering", "کیټرینګ", "کترینگ")}</p>
            <h2 className="tease-title disp">{tr("Big day? We bring the deg.", "لویه ورځ؟ موږ دیګ راوړو.", "روز بزرگ؟ ما دیگ را می‌آوریم.")}</h2>
            <p className="tease-p">{tr("Weddings, engagements, office lunches and family gatherings — fresh biryani in large degs.", "وادونه، کوژدې، دفتري غرمنۍ او کورنۍ غونډې — په لویو دیګونو کې تازه بریاني.", "عروسی، نامزدی، ناهار اداری و محافل فامیلی — بریانی تازه در دیگ‌های بزرگ.")}</p>
            <div className="tease-cta">
              <Link to="/catering" className="btn btn-gold">{tr("Plan my event", "پروګرام پلان کړئ", "برنامه‌ریزی رویداد")}</Link>
              <CallButton />
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="sec sec-white">
        <div className="wrap">
          <Reveal><SectionTitle title={tr("Order in 3 steps", "په ۳ ګامونو کې امر وکړئ", "سفارش در ۳ قدم")} sub={tr("Simple, quick, on WhatsApp.", "ساده، چټک، په واټساپ کې.", "ساده، سریع، در واتساپ.")} /></Reveal>
          <div className="steps">
            {steps.map((s, k) => (
              <Reveal key={s.n} d={k * 0.12}>
                <div className="step">
                  <span className="step-n">{s.n}</span>
                  <span className="step-ic"><s.Ic /></span>
                  <h3 className="disp">{s.h}</h3>
                  <p>{s.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BRANCHES */}
      <section className="sec sec-cream">
        <div className="wrap">
          <Reveal><SectionTitle title={tr("Find a branch", "څانګه ومومئ", "شعبه پیدا کنید")} sub={tr("Across Kabul. Branch details are being confirmed.", "په ټول کابل کې. د څانګو معلومات تاییدېږي.", "در سراسر کابل. اطلاعات شعبات در حال تایید است.")} /></Reveal>
          <div className="b-grid">
            {BRANCHES.slice(0, 3).map((b, k) => (
              <Reveal key={k} d={k * 0.1}>
                <div className="b-card">
                  <span className="b-pin"><MapPin /></span>
                  <p className="b-name disp">{t(b.n)}</p>
                  <div style={{ marginTop: 14 }}><Pending /></div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="b-more"><Link to="/branches" className="link-arrow">{tr("See all 6 branches", "ټولې ۶ څانګې", "همه ۶ شعبه")} <ArrowRight /></Link></div>
        </div>
      </section>

      {/* TESTIMONIALS (placeholders) */}
      <section className="sec sec-white">
        <div className="wrap">
          <Reveal><SectionTitle title={tr("What guests say", "میلمانه څه وايي", "مهمانان چه می‌گویند")} sub={tr("Placeholder — real customer reviews to be added.", "ځای نیونکی — اصلي نظرونه به اضافه شي.", "نمونه — نظرات واقعی اضافه خواهد شد.")} /></Reveal>
          <div className="t-grid">
            {[1, 2, 3].map((k) => (
              <Reveal key={k} d={k * 0.1}>
                <div className="t-card">
                  <Quote />
                  <p>{tr("Customer review placeholder", "د پیرودونکي نظر", "نظر مشتری")}</p>
                  <p className="t-by">— {tr("Customer name", "د پیرودونکي نوم", "نام مشتری")}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
