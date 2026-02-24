"use client";
interface StickyItem {
  title?: string;
  url?: string;
  target?: string;
}

interface StickyBarSectionProps {
  items: StickyItem[];
}

export default function StickyBarSection({ items }: StickyBarSectionProps) {
  if (!items?.length) return null;

  const renderLinks = (dupKey: string) => (
    <div key={dupKey} className="flex">
      {items.map((item, idx) => {
        const href = item.url || "#";
        const target = item.target || "_self";
        const rel = target === "_blank" ? "noopener noreferrer" : undefined;
        return (
          <a
            key={`${dupKey}-${idx}`}
            href={href}
            target={target}
            rel={rel}
            className="mx-8 hover:text-brand whitespace-nowrap"
          >
            {item.title || "Link"}
          </a>
        );
      })}
    </div>
  );

  return (
    <section
      className="bg-green-700 border-b border-emerald-100 font-semibold overflow-hidden"
      id="categories"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-2 py-3 text-[14px] text-white overflow-hidden">
        <div className="marquee relative flex overflow-hidden">
          <div
            className="marquee__inner flex animate-marquee whitespace-nowrap"
            style={{
              animationDuration: "25s",
            }}
          >
            {renderLinks("set1")}
            {renderLinks("set2")}
            {renderLinks("set3")}
          </div>
        </div>
      </div>

      {/* Marquee animation styles */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        .animate-marquee {
          animation: marquee linear infinite;
        }
      `}</style>
    </section>
  );
}
