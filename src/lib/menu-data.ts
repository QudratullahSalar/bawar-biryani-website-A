import hero from "@/assets/hero-biryani.webp";
import afghani from "@/assets/afghani.webp";
import mumbai from "@/assets/mumbai.webp";
import chicken from "@/assets/chicken.webp";
import sides from "@/assets/sides.webp";
import deg from "@/assets/catering-deg.webp";

export type Cat = "chicken" | "afghani" | "mumbai" | "deg" | "family" | "catering" | "sides";
export type T3 = [string, string, string];

export const CATS: { k: Cat; img: string; n: T3 }[] = [
  { k: "chicken", img: chicken, n: ["Chicken Biryani", "د چرګ بریاني", "بریانی مرغ"] },
  { k: "afghani", img: afghani, n: ["Afghani Biryani", "افغاني بریاني", "بریانی افغانی"] },
  { k: "mumbai", img: mumbai, n: ["Mumbai-style", "ممبۍ بریاني", "بریانی بمبئی"] },
  { k: "deg", img: hero, n: ["Chicken Deg", "د چرګ دیګ", "دیگ مرغ"] },
  { k: "family", img: hero, n: ["Family Packs", "کورنۍ پکېجونه", "بسته‌های فامیلی"] },
  { k: "catering", img: deg, n: ["Catering Deg", "کیټرینګ دیګ", "دیگ کترینگ"] },
  { k: "sides", img: sides, n: ["Sides", "مخلفات", "مخلفات"] },
];

export const DISHES: { cat: Cat; img: string; n: T3; d: T3; price?: string; was?: string; tag?: T3 }[] = [
  { cat: "chicken", img: chicken, n: ["Chicken Biryani", "د چرګ بریاني", "بریانی مرغ"], d: ["Saffron rice layered with tender spiced chicken and crispy onions.", "زعفراني وریجې د مسالې لرونکي چرګ او سرو پیازو سره.", "برنج زعفرانی با مرغ ادویه‌دار و پیاز داغ."], tag: ["Bestseller", "ډېر پلورل شوی", "پرفروش"] },
  { cat: "afghani", img: afghani, n: ["Afghani Biryani", "افغاني بریاني", "بریانی افغانی"], d: ["Our Kabul take — fragrant rice, carrots, raisins and slow-cooked meat.", "د کابل خوند — خوشبويه وریجې، ګازرې، کشمش او ورو پخه غوښه.", "به سبک کابل — برنج خوشبو، زردک، کشمش و گوشت آرام‌پز."], tag: ["Signature", "ځانګړی", "ویژه"] },
  { cat: "mumbai", img: mumbai, n: ["Mumbai-style Biryani", "ممبۍ بریاني", "بریانی بمبئی"], d: ["Bold, spicy masala rice with chicken and boiled egg.", "تېزه مساله لرونکې وریجې د چرګ او هګۍ سره.", "برنج مساله‌دار تند با مرغ و تخم مرغ."], tag: ["Spicy", "تېز", "تند"] },
  { cat: "deg", img: hero, n: ["Chicken Deg", "د چرګ دیګ", "دیگ مرغ"], d: ["A full pot of chicken biryani, cooked the traditional way.", "د چرګ بریاني بشپړ دیګ، په دودیز ډول پوخ.", "یک دیگ کامل بریانی مرغ، به روش سنتی."] },
  { cat: "family", img: hero, n: ["Family Pack", "کورنۍ پکېج", "بسته فامیلی"], d: ["1kg rice + 1kg chicken · serves 6–7 people.", "۱ کیلو وریجې + ۱ کیلو چرګ · د ۶–۷ کسانو لپاره.", "۱ کیلو برنج + ۱ کیلو مرغ · برای ۶–۷ نفر."], price: "2200", was: "2500", tag: ["Promo", "تخفیف", "تخفیف"] },
  { cat: "catering", img: deg, n: ["Large Catering Deg", "لوی کیټرینګ دیګ", "دیگ بزرگ کترینگ"], d: ["For weddings, gatherings and office events. Ask for a quote.", "د وادونو، غونډو او دفتري پروګرامونو لپاره.", "برای عروسی‌ها، محافل و رویدادهای اداری."] },
  { cat: "sides", img: sides, n: ["Salad · Yogurt · Chutney · Lemon", "سلاته · مستې · چټني · لیمو", "سالاد · ماست · چتنی · لیمو"], d: ["The perfect companions to every plate.", "د هرې پلېټ غوره ملګري.", "همراهان عالی هر بشقاب."] },
];

export const BRANCHES: { n: T3; note?: T3 }[] = [
  { n: ["Ahmad Shah Baba Mina – Mamooriat Intersection", "احمد شاه بابا مینه – د مامورینو څلورلاری", "احمدشاه بابا مینه – چهارراهی مامورین"], note: ["Main area", "اصلي ځای", "محل اصلی"] },
  { n: ["Pul-e-Charkhi Bazaar", "د پل چرخي بازار", "بازار پل چرخی"] },
  { n: ["Second Intersection – opposite Totakhel Market", "دویم څلورلاری – د توتاخېل مارکېټ مخې ته", "چهارراهی دوم – مقابل مارکت توتاخیل"] },
  { n: ["Asia Market", "آسیا مارکېټ", "آسیا مارکت"] },
  { n: ["Karte Naw – Road 3, opposite Post Office", "کارته نو – درېیم سړک، د پوستې مخې ته", "کارته نو – سرک سوم، مقابل پسته‌خانه"] },
  { n: ["Bat Khak Intersection", "د بت خاک څلورلاری", "چهارراهی بت‌خاک"], note: ["Previously reported temporarily closed", "مخکې لنډمهاله تړل شوې ښودل شوې", "قبلاً موقتاً بسته گزارش شده"] },
];

export { hero as HERO_IMG, deg as DEG_IMG, sides as SIDES_IMG, afghani as AFGHANI_IMG, mumbai as MUMBAI_IMG, chicken as CHICKEN_IMG };
