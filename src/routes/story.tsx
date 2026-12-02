import { createFileRoute } from "@tanstack/react-router";
import { Heart, ShieldCheck, Sparkles, User } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PageHero, WhatsAppButton, Reveal } from "@/components/site";
import { DEG_IMG } from "@/lib/menu-data";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story — Bawar Biryani" },
      { name: "description", content: "Taste, Trust and Love — the philosophy behind Bawar Biryani in Kabul." },
      { property: "og:title", content: "Our Story — Bawar Biryani" },
      { property: "og:description", content: "Taste, Trust and Love — the philosophy behind Bawar Biryani." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Story,
});

function Story() {
  const { tr } = useLang();
  const pillars = [
    { Ic: Sparkles, ar: "خوند", n: tr("Taste", "خوند", "طعم"), d: tr("Every grain seasoned with care, every deg cooked slowly.", "هره دانه په پاملرنه، هر دیګ ورو پوخ.", "هر دانه با دقت، هر دیگ آرام پخته.") },
    { Ic: ShieldCheck, ar: "باور", n: tr("Trust", "باور", "اعتماد"), d: tr("Fresh ingredients and honest portions you can count on.", "تازه مواد او صادقانه برخې.", "مواد تازه و سهم‌های صادقانه.") },
    { Ic: Heart, ar: "مینه", n: tr("Love", "مینه", "عشق"), d: tr("Food made the way we'd make it for our own family.", "خواړه لکه د خپلې کورنۍ لپاره.", "غذا مثل غذای خانواده خودمان.") },
  ];
  return (
    <>
      <PageHero eyebrow={tr("Our story", "زموږ کیسه", "داستان ما")} title={tr("Taste. Trust. Love.", "خوند، باور او مینه", "طعم، اعتماد، عشق")} />
      <section className="sec sec-cream" style={{ paddingTop: 30 }}>
        <div className="wrap story">
          <Reveal kind="l">
            <div className="story-img">
              <img src={DEG_IMG} alt="" loading="lazy" width={1600} height={1008} />
              <span className="story-badge">باور<br />بریاني</span>
            </div>
          </Reveal>
          <Reveal kind="r">
            <div>
              <p className="story-ar">باور بریاني</p>
              <h2 className="disp">{tr("A pot of biryani, a promise kept.", "د بریاني یو دیګ، یوه پوره ژمنه.", "یک دیگ بریانی، یک وعده وفا شده.")}</h2>
              <div className="ph-box">
                <div className="ph-head"><span className="ph-avatar"><User /></span><p>{tr("Founder story — placeholder", "د بنسټ اېښودونکي کیسه — ځای نیونکی", "داستان بنیان‌گذار — نمونه")}</p></div>
                <p>{tr("The real story of how Bawar Biryani began will be added here once provided by the owners.", "د باور بریاني د پیل اصلي کیسه به وروسته دلته اضافه شي.", "داستان واقعی آغاز باور بریانی پس از دریافت اینجا اضافه می‌شود.")}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="sec pillars">
        <div className="hero-bg"><div className="pattern" /></div>
        <div className="wrap">
          <div className="pillar-grid">
            {pillars.map((p, k) => (
              <Reveal key={p.ar} d={k * 0.12}>
                <div className="pillar">
                  <p.Ic />
                  <p className="ar">{p.ar}</p>
                  <p className="nm disp">{p.n}</p>
                  <p>{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="pillars-cta"><WhatsAppButton /></div>
        </div>
      </section>
    </>
  );
}
