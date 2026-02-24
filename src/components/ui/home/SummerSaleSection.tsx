interface SummerSaleSectionProps {
  title: string;
  content: string;
  button: { title: string; url: string; target?: string };
  backgroundUrl?: string;
}

export default function SummerSaleSection({
  title,
  content,
  button,
  backgroundUrl,
}: SummerSaleSectionProps) {
  return (
    <section className="relative md:py-16 py-8">
      <div className="w-full max-w-[1400px] mx-auto px-4 text-center text-white">
        <div className="absolute inset-0 -z-10">
          <img
            alt="Promo"
            className="h-full w-full object-cover"
            src={
              backgroundUrl ||
              "https://images.unsplash.com/photo-1590959651373-a3db0f38a961?q=80&w=1600&auto=format&fit=crop"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        </div>
        <div className="container-fluid mx-auto px-4 text-center text-white">
          <h3 className="mt-2 font-normal anton-font text-[30px] md:text-[60px]">
            {title}
          </h3>
          <p className="max-w-2xl mx-auto mt-1 pb-2 text-white/90">{content}</p>
          <a
            className="uppercase inline-flex mt-6 py-3 rounded-md bg-white text-black text-brand font-semibold hover:bg-white/90 px-20"
            href={button?.url || "#best"}
            target={button?.target || "_self"}
            rel={
              button?.target === "_blank" ? "noopener noreferrer" : undefined
            }
          >
            {button?.title || "Shop Now"}
          </a>
        </div>
      </div>
    </section>
  );
}
