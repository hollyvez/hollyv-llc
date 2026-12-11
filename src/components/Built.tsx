import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Compass, Feather, Radio } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Item = {
  title: string;
  blurb: string;
  label: string;
  href: string;
  internal?: boolean;
  icon: LucideIcon;
  featured?: boolean;
};

const ITEMS: Item[] = [
  {
    title: "Product Bands",
    blurb: "A free PM capabilities self-reflection. Rate yourself across eight areas, from entry-level PM to executive, and see where you're strongest.",
    label: "Try it",
    href: "/bands",
    internal: true,
    icon: Compass,
    featured: true,
  },
  {
    title: "Les Morts",
    blurb: "Death notifications for the professionally curious. Pay $1, pick someone, and be the first to know.",
    label: "lesmorts.org",
    href: "https://lesmorts.org",
    icon: Radio,
  },
  {
    title: "One AI Philosopher",
    blurb: "A home for my writing on AI, product, and what it means to build thoughtfully.",
    label: "oneaiphilosopher.com",
    href: "https://oneaiphilosopher.com",
    icon: Feather,
  },
  {
    title: "Boulder Startup Week",
    blurb: "Rebuilt the website for Colorado's biggest free startup week. I also built onboarding and profiles for Revel, Ryan's events platform behind it.",
    label: "boulderstartupweek.com",
    href: "https://boulderstartupweek.com",
    icon: CalendarDays,
  },
];

const cardClass = (featured?: boolean) =>
  `group flex flex-col h-full p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow ${
    featured ? "bg-navy text-white" : "bg-white text-navy"
  }`;

const CardBody = ({ item }: { item: Item }) => {
  const Icon = item.icon;
  return (
    <>
      <div className="text-coral mb-4">
        <Icon size={36} />
      </div>
      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
      <p className={`flex-1 mb-5 ${item.featured ? "text-gray-300" : "text-gray-600"}`}>{item.blurb}</p>
      <span className="inline-flex items-center gap-1 font-semibold text-coral group-hover:underline">
        {item.label}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );
};

export const Built = () => (
  <section id="built" className="py-20 bg-cream">
    <div className="container mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-4 text-navy">Things I've Built</h2>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        My own projects, built hands-on. I can advise on building because I'm still doing it myself.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {ITEMS.map((item) =>
          item.internal ? (
            <Link key={item.title} to={item.href} className={cardClass(item.featured)}>
              <CardBody item={item} />
            </Link>
          ) : (
            <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" className={cardClass(item.featured)}>
              <CardBody item={item} />
            </a>
          )
        )}
      </div>
    </div>
  </section>
);
