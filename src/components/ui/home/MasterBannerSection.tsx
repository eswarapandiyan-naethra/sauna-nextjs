import Link from "next/link";

interface MasterBannerSectionProps {
  bannerImageUrl: string;
  banner: any; // GraphQL mainBannerSection object
}

export default function MasterBannerSection({
  bannerImageUrl,
  banner,
}: MasterBannerSectionProps) {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat min-h-[300px] md:min-h-[420px]"
      style={{ backgroundImage: `url(${bannerImageUrl})` }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative max-w-md mx-auto text-center text-white py-20 md:py-24">
        <h1 className="text-xl md:text-4xl font-bold mb-4">
          {banner.homepageBannerTitle}
        </h1>

        <p className="mb-6">{banner.homepageBannerSubTitle}</p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href={banner.homepageBannerBtnShopTitleUrl || "#"}>
            <button className="bg-green-700 px-6 py-2 rounded hover:bg-green-600">
              {banner.homepageBannerBtnShopTitle}
            </button>
          </Link>

          <Link href={banner.homepageBannerBtnHeaterTitleUrl || "#"}>
            <button className="bg-gray-800 px-6 py-2 rounded hover:bg-gray-700">
              {banner.homepageBannerBtnHeaterTitle}
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
