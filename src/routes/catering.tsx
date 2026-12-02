import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Users, Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { WhatsAppButton, CallButton, SectionTitle, Reveal, WA } from "@/components/site";
import { DEG_IMG } from "@/lib/menu-data";

export const Route = createFileRoute("/catering")({
  head: () => ({
    meta: [
      { title: "Catering — Bawar Biryani Kabul" },
      { name: "description", content: "Biryani catering in large degs for weddings, gatherings and office events in Kabul." },
      { property: "og:title", content: "Catering — Bawar Biryani" },
      { property: "og:description", content: "Large-deg biryani catering in Kabul. Inquire on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catering,
});

function Catering() {
  const { tr } = useLang();
  const [guests, setGuests] = useState(100);
  const msg = encodeURIComponent(`Salam! Catering inquiry for about ${guests} guests.`);
  const match = guests <= 50 ? 0 : guests <= 150 ? 1 : 2;
  const icons = Math.min(40, Math.round(guests / 10) * 2);
  const pct = ((guests - 10) / 990) * 100;
  const pkgs = [
    { n: tr("Gathering", "کوچنۍ غونډه", "محفل کوچک"), g: "20–50", f: [tr("Chicken biryani deg", "د چرګ بریاني دیګ", "دیگ بریانی مرغ"), tr("Salad & yogurt", "سلاته او مستې", "سالاد و ماست")], hot: false },
    { n: tr("Celebration", "جشن", "جشن"), g: "50–150", f: [tr("Choice of biryani", "د بریاني انتخاب", "انتخاب بریانی"), tr("Salad, yogurt, chutney", "سلاته، مستې، چټني", "سالاد، ماست، چتنی"), tr("Lemon & sides", "لیمو او مخلفات", "لیمو و مخلفات")], hot: true },
    { n: tr("Wedding / Large", "واده / لوی", "عروسی / بزرگ"), g: "150+", f: [tr("Multiple large degs", "څو لوی دیګونه", "چند دیگ بزرگ"), tr("Full sides spread", "بشپړ مخلفات", "مخلفات کامل"), tr("Custom planning", "ځانګړی پلان", "برنامه‌ریزی ویژه")], hot: false },
  ];
  return (
    <>
      <section className="chero">
        <div className="chero-bg"><img src={DEG_IMG} alt="Biryani deg" width={1600} height={1008} fetchPriority="high" /></div>
        <div className="chero-shade" />
        <div className="wrap">
          <p className="eyebrow">{tr("Catering & large deg", "کیټرینګ او لوی دیګ", "کترینگ و دیگ بزرگ")}</p>
          <h1 className="disp">{tr("Feed the whole celebration", "ټول جشن ماړه کړئ", "کل جشن را سیر کنید")}</h1>
          <div className="chero-cta"><WhatsAppButton label={tr("Request a quote", "بیه وغواړئ", "درخواست قیمت")} /><CallButton /></div>
        </div>
      </section>

      <section className="sec sec-cream">
        <div className="wrap" style={{ maxWidth: 940 }}>
          <Reveal>
            <div className="calc">
              <div className="hero-bg"><div className="pattern" /></div>
              <div className="calc-in">
                <span className="calc-ic"><Users /></span>
                <h2 className="disp">{tr("How many guests?", "څو میلمانه؟", "چند مهمان؟")}</h2>
                <div className="calc-row">
                  <button className="calc-btn" aria-label="Fewer" onClick={() => setGuests(Math.max(10, guests - 10))}><Minus /></button>
                  <p className="calc-num"><span key={guests}>{guests}</span></p>
                  <button className="calc-btn" aria-label="More" onClick={() => setGuests(Math.min(1000, guests + 10))}><Plus /></button>
                </div>
                <div className="calc-people" aria-hidden="true">
                  {Array.from({ length: icons }, (_, k) => <i key={k} />)}
                  {guests > 400 && <i className="more">+</i>}
                </div>
                <input className="range" type="range" min={10} max={1000} step={10} value={guests} aria-label="Guests" style={{ ["--p" as string]: `${pct}%` }} onChange={(e) => setGuests(Number(e.target.value))} />
                <p className="calc-note">{tr("We'll confirm deg size and pricing on WhatsApp.", "د دیګ اندازه او بیه به په واټساپ کې تایید کړو.", "اندازه دیگ و قیمت را در واتساپ تایید می‌کنیم.")}</p>
                <div className="calc-send"><a href={`${WA}?text=${msg}`} target="_blank" rel="noreferrer" className="btn btn-wa">{tr("Send inquiry", "پوښتنه ولېږئ", "ارسال درخواست")} · {guests}</a></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="wrap">
          <Reveal><SectionTitle title={tr("Packages", "پکېجونه", "بسته‌ها")} sub={tr("Pricing shared on request.", "بیه د غوښتنې پر اساس.", "قیمت بر اساس درخواست.")} /></Reveal>
          <div className="pk-grid">
            {pkgs.map((p, k) => (
              <Reveal key={p.g} d={k * 0.12}>
                <div className={`pk ${p.hot ? "hot" : ""} ${match === k ? "match" : ""}`} style={{ height: "100%" }}>
                  {match === k && <span className="chip pk-badge">{tr("Fits your guests", "ستاسو میلمنو ته سم", "مناسب مهمانان شما")}</span>}
                  <h3 className="disp">{p.n}</h3>
                  <p className="g">{p.g} {tr("guests", "میلمانه", "مهمان")}</p>
                  <ul>{p.f.map((f) => <li key={f}><Check />{f}</li>)}</ul>
                  <a href={WA} target="_blank" rel="noreferrer" className="btn btn-gold btn-block">{tr("Inquire", "پوښتنه", "استعلام")}</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
