type InstaReelLink = {
  title?: string;
  url?: string;
  target?: string;
};

type InstaReelItem = {
  id: string;
  videoUrl: string;
  thumbnailUrl: string;
  link: InstaReelLink;
};

type Props = {
  items?: InstaReelItem[];
};

export default function InstaReelsSection({ items = [] }: Props) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="py-10">
      <div className="container-fluid mx-auto px-4 md:px-10">
        <div className="text-center mb-8">
          <h2 className="text-[20px] md:text-[30px] font-semibold">
            View our Saunas in Real Canadians Homes
          </h2>
          <p className="text-gray-700 text-[18px] pt-5">
            See our saunas in beautiful Canadian homes, crafted with care and
            precision
            <br />
            @saunaspecialistinc
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center [&_i]:pl-1 [&_a]:uppercase [&_a]:font-semibold [&_a]:text-base [&_a]:pt-3">
          {items.map((item) => {
            const target = item.link.target || "_self";
            const rel = target === "_blank" ? "noreferrer noopener" : undefined;
            return (
              <div key={item.id}>
                <video
                  className="aspect-[4/6] w-full object-cover mx-auto"
                  controls
                  poster={item.thumbnailUrl || undefined}
                >
                  {item.videoUrl ? (
                    <source src={item.videoUrl} type="video/mp4" />
                  ) : null}
                  Your browser does not support the video tag.
                </video>
                <a
                  className="flex items-center justify-center gap-2 text-gray-700"
                  href={item.link.url || "#"}
                  target={target}
                  rel={rel}
                >
                  <span>{item.link.title || "Explore"}</span>
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
