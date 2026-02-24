interface ExperienceSectionProps {
  title: string;
  content: string;
  button: { title: string; url: string; target?: string };
  backgroundUrl?: string;
}

export default function ExperienceSection({
  title,
  content,
  button,
  backgroundUrl,
}: ExperienceSectionProps) {
  return (
    <section className="relative" id="experience">
      <div className="absolute inset-0 -z-10">
        <img
          alt="Experience"
          className="h-full w-full object-cover"
          src={
            backgroundUrl ||
            "https://www.sauna.ca/wp-content/uploads/2023/04/1620719748-solide3dpiha.webp"
          }
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <div className="container-fluid mx-auto px-4 py-20 text-center text-white">
        <h2 className="font-semibold text-[30px] md:text-[60px]">{title}</h2>
        <p className="max-w-2xl mx-auto py-3 text-white/90">{content}</p>
        <a
          className="inline-flex mt-6 px-6 py-3 bg-white text-black text-brand font-semibold hover:bg-white/90 rounded-[12px]"
          href={button?.url || "#"}
          target={button?.target || "_self"}
          rel={button?.target === "_blank" ? "noopener noreferrer" : undefined}
        >
          {button?.title || "Learn More"}
        </a>
      </div>
    </section>
  );
}
