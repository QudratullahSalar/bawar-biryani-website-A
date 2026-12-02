import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { CATS, DISHES, type Cat } from "@/lib/menu-data";
import { DishCard, PageHero, WhatsAppButton, Reveal } from "@/components/site";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Bawar Biryani Kabul" },
      { name: "description", content: "Chicken, Afghani and Mumbai-style biryani, chicken deg, family packs, catering and sides." },
      { property: "og:title", content: "Menu — Bawar Biryani" },
      { property: "og:description", content: "Explore the Bawar Biryani menu and order on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { tr } = useLang();
  const t = (x: [string, string, string]) => tr(...x);
  const [cat, setCat] = useState<Cat | "all">("all");
  const list = cat === "all" ? DISHES : DISHES.filter((d) => d.cat === cat);
  return (
    <>
      <PageHero eyebrow={tr("Our menu", "زموږ مینو", "منوی ما")} title={tr("Made to crave", "د زړه خوښه", "دلخواه شما")} sub={tr("Prices are shared on WhatsApp — only confirmed offers are listed here.", "بیې په واټساپ کې شریکېږي — دلته یوازې تایید شوې وړاندیزونه ښودل کېږي.", "قیمت‌ها در واتساپ اعلام می‌شود — فقط پیشنهادهای تاییدشده اینجا آمده است.")} />
      <section className="sec sec-cream" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="filters">
            <button onClick={() => setCat("all")} className={`filter all ${cat === "all" ? "on" : ""}`}>{tr("All", "ټول", "همه")}</button>
            {CATS.map((c) => (
              <button key={c.k} onClick={() => setCat(c.k)} className={`filter ${cat === c.k ? "on" : ""}`}>
                <img src={c.img} alt="" width={34} height={34} />{t(c.n)}
              </button>
            ))}
          </div>
          <div className="menu-grid" key={cat}>
            {list.map((d, k) => (
              <div key={d.n[0]} style={{ ["--i" as string]: k }}>
                <DishCard img={d.img} name={t(d.n)} desc={t(d.d)} tag={d.tag ? t(d.tag) : undefined} price={d.price} was={d.was} />
              </div>
            ))}
          </div>
          <Reveal><div className="menu-cta"><WhatsAppButton /></div></Reveal>
        </div>
      </section>
    </>
  );
}
