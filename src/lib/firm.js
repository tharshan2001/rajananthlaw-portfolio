import { HeartHandshake, Scale, ShieldCheck } from "@/components/icons";
import { BASE } from "@/lib/site";

export const FIRM = "Law Office of Rajananth S";
export const NAME = "Rajananth Srisachidanandam";
export const TITLE = "Barrister & Solicitor";
export const TAGLINE = "A fierce commitment to human rights and expanded access to justice.";
export const PHONE_RAW = "6479864500";
export const PHONE = "(647) 986-4500";
export const EMAIL = "law@rajananthlaw.com";
export const ADDRESS_FULL = "2020 Brimley Rd, Scarborough, ON M1S 4R7";
export const ADDRESS_SHORT = "2020 Brimley Rd, Scarborough, ON";
export const HOURS = "Mon – Fri · 9:00 AM – 6:00 PM";
export const CALENDLY = "https://calendly.com/law-rajananthlaw";
export const MAP_SRC = "https://www.google.com/maps?q=2020+Brimley+Rd,+Scarborough,+ON+M1S+4R7&output=embed";


export const responsive = (name, widths) => ({
  src: `${BASE}/img/${name}-${widths[widths.length - 1]}.jpg`,
  srcSet: widths.map((w) => `${BASE}/img/${name}-${w}.jpg ${w}w`).join(", "),
});
export const IMG_HERO = responsive("hero", [800, 1200, 1800]);
export const IMG_CITY = responsive("city", [900, 1400, 1800]);
export const IMG_OFFICE = responsive("office", [700, 1100, 1400]);

export const NAV = [
  { label: "Practice Areas", href: "#practice" },
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];


export const STATS = [
  { value: "3", label: "Master of Laws (LL.M.) degrees" },
  { value: "3", label: "Continents of professional experience" },
  { value: "100%", label: "Commitment to access to justice" },
  { value: "ON", label: "Licensed Barrister & Solicitor" },
];

export const STORY = [
  {
    num: "01",
    heading: "Born of Resilience",
    body: "Born in Jaffna, Sri Lanka, Rajananth Srisachidanandam spent his early years — alongside his mother, younger sister and grandparents — navigating the complexities and hardships of the country's civil war. That firsthand experience with conflict and displacement instilled a lifelong resilience and a profound appreciation for the rule of law.",
  },
  {
    num: "02",
    heading: "An International Career",
    body: "After relocating to Colombo in the 1990s to pursue his education, he built an impressive international career spanning the Middle East and Sri Lanka — excelling in Human Resources Management and Anti-Money Laundering within the banking sector, and earning a BA (Hons) and an MBA in Human Resources.",
  },
  {
    num: "03",
    heading: "A Return to Law",
    body: "Driven by a desire to transition into high-level advocacy, Rajananth returned to law school in 2019, earning an LLB (Hons) from the University of London. In 2022, he migrated to Canada as a skilled professional and Permanent Resident, immediately embarking on the rigorous path to Canadian legal accreditation.",
  },
  {
    num: "04",
    heading: "Called to the Bar",
    body: "He furthered his specialization with three Master of Laws (LL.M.) degrees from Osgoode Hall Law School at York University, ultimately passing the Ontario Bar to become a licensed Barrister & Solicitor. Today he leverages his unique global background to serve the public in cases demanding a fierce commitment to human rights.",
  },
];

export const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Rigorous & Prepared",
    body: "Every matter is met with meticulous preparation and a strategy built for the courtroom, not just the file.",
  },
  {
    icon: HeartHandshake,
    title: "Human-Centred",
    body: "Behind every case is a person and a future. We listen first, and we advocate with genuine care.",
  },
  {
    icon: Scale,
    title: "Access to Justice",
    body: "A fierce commitment to human rights and to widening the door of justice for those who need it most.",
  },
];


export const MARQUEE = [
  "Immigration",
  "Refugee",
  "Criminal Defence",
  "Judicial Review",
  "Human Rights",
  "Access to Justice",
  "Permanent Residency",
  "Bail Hearings",
];

export const EASE = [0.22, 1, 0.36, 1];
