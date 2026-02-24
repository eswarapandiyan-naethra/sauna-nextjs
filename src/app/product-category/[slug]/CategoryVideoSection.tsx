import Image from "next/image";

type VideoItem = {
  video_real_thumbnail_image?: any; // could be {url: string} or ID
  real_video_urls?: any; // could be {url: string} or ID
  link_for_video_category?: {
    title?: string;
    url?: string;
    target?: string;
  };
};

interface Props {
  data: {
    video_section_title?: string;
    video_section_descriptions?: string;
    real_video_section?: VideoItem[];
  } | null;
}

export default function CategoryVideoSection({ data }: Props) {
  if (!data) return null;

  const {
    video_section_title,
    video_section_descriptions,
    real_video_section,
  } = data;

  return (
    <section className="bg-[#FCFAF8] rounded-lg pt-12 pb-6">
      <div className="px-4 text-center mb-2">
        {video_section_title && (
          <h2 className="text-[20px] md:text-[30px] font-bold mb-2">
            {video_section_title}
          </h2>
        )}
        {video_section_descriptions && (
          <p
            className="text-black pt-4 pb-6 max-w-2xl mx-auto"
            dangerouslySetInnerHTML={{ __html: video_section_descriptions }}
          />
        )}
      </div>

      <div className="container-fluid mx-auto px-4 md:px-10 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center p-10 md:p-4 lg:p-4">
          {real_video_section?.map((item, index) => {
            // Handle URL for video
            const videoUrl =
              typeof item.real_video_urls === "string"
                ? item.real_video_urls
                : item.real_video_urls?.url || "";

            const thumbUrl =
              typeof item.video_real_thumbnail_image === "string"
                ? item.video_real_thumbnail_image
                : item.video_real_thumbnail_image?.url || "";

            const link = item.link_for_video_category;

            return (
              <div key={index}>
                <div className="relative aspect-[4/6] rounded-md overflow-hidden">
                  {videoUrl ? (
                    <video
                      className="w-auto lg:w-full object-cover mx-auto rounded-md"
                      controls
                      poster={thumbUrl || undefined}
                    >
                      <source src={videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : thumbUrl ? (
                    <Image
                      src={thumbUrl}
                      alt={link?.title || "Video thumbnail"}
                      width={400}
                      height={600}
                      className="object-cover w-full rounded-md"
                    />
                  ) : null}
                </div>

                {link?.title && (
                  <a
                    href={link.url || "#"}
                    target={link.target || "_self"}
                    className="flex items-center gap-2 text-gray-700 underline mt-2 justify-center"
                    rel={
                      link.target === "_blank"
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {link.title}
                    <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
