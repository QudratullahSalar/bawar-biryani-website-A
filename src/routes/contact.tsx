import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PageHero, Reveal, PHONE, WA, TEL, EMAIL } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Bawar Biryani Kabul" },
      { name: "description", content: "Call or WhatsApp 0789814740, email bawarbiryani@gmail.com." },
      { property: "og:title", content: "Contact — Bawar Biryani" },
      { property: "og:description", content: "Call or WhatsApp Bawar Biryani in Kabul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { tr } = useLang();
  const items = [
    { i: MessageCircle, l: "WhatsApp", v: PHONE, h: WA, c: "wa" },
    { i: Phone, l: tr("Phone", "ټلیفون", "تلفن"), v: PHONE, h: TEL, c: "ph" },
    { i: Mail, l: tr("Email", "برېښنالیک", "ایمیل"), v: EMAIL, h: `mailto:${EMAIL}`, c: "em" },
  ];
  return (
    <>
      <PageHero eyebrow={tr("Contact", "اړیکه", "تماس")} title={tr("Let's talk biryani", "راځئ د بریاني خبرې وکړو", "بیایید درباره بریانی صحبت کنیم")} />
      <section className="sec sec-cream" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="c-grid">
            {items.map((x, k) => (
              <Reveal key={x.l} d={k * 0.1}>
                <a href={x.h} target="_blank" rel="noreferrer" className={`c-card ${x.c}`}>
                  <x.i />
                  <p className="lb">{x.l}</p>
                  <p className="vl ltr">{x.v}</p>
                </a>
              </Reveal>
            ))}
          </div>
          <div className="c-row">
            <Reveal kind="l">
              <div className="c-social" style={{ height: "100%" }}>
                <h3 className="disp">{tr("Social", "ټولنیز", "شبکه‌های اجتماعی")}</h3>
                <p>Facebook · Instagram · TikTok</p>
                <p className="handle ltr">@bawar.biryani</p>
              </div>
            </Reveal>
            <Reveal kind="r">
              <div className="map">
                <div className="map-in">
                  <span className="map-pin"><MapPin /></span>
                  <p>{tr("Ahmad Shah Baba Mina, near Mamooriat Intersection, Kabul", "احمد شاه بابا مینه، د مامورینو څلورلاري ته نږدې، کابل", "احمدشاه بابا مینه، نزدیک چهارراهی مامورین، کابل")}</p>
                  <small>{tr("Map placeholder", "د نقشې ځای", "جای نقشه")}</small>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
