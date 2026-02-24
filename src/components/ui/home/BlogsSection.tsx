import { ArrowRight } from "lucide-react";

type WPPost = any;

function extractFeaturedImageUrl(post: WPPost): string {
  return (
    post.image ||
    "https://images.unsplash.com/photo-1590959651373-a3db0f38a961?q=80&w=1200&auto=format&fit=crop"
  );
}

function formatPostDate(dateStr?: string): string {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return `| ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  } catch {
    return "";
  }
}

function sanitizeHtml(html: string): string {
  if (!html) return "";
  let sanitized = html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "")
    .replace(/javascript:/gi, "");
  return sanitized.trim();
}

interface BlogsSectionProps {
  title: string;
  seeAll: { title?: string; url?: string; target?: string };
  featuredPost: WPPost | null;
  listPosts: WPPost[];
  readMoreFeatured: string;
  readMoreList: string;
}

export default function BlogsSection({
  title,
  seeAll,
  featuredPost,
  listPosts,
  readMoreFeatured,
  readMoreList,
}: BlogsSectionProps) {
  const safeFeaturedPost = featuredPost;
  const safeListPosts = Array.isArray(listPosts) ? listPosts : [];

  const safeSeeAll = {
    title: seeAll?.title || "See all posts",
    url: seeAll?.url || "#",
    target: seeAll?.target || "_self",
  };

  return (
    <section className="container-fluid mx-auto px-4 md:px-10 py-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[20px] md:text-[30px] font-semibold">{title}</h2>
        <a
          className="px-4 py-3 text-[14px] md:text-[18px] border border-gray-300 font-medium bg-gray-100 rounded-lg hover:bg-gray-200"
          href={safeSeeAll.url}
          target={safeSeeAll.target}
          rel={
            safeSeeAll.target === "_blank" ? "noopener noreferrer" : undefined
          }
        >
          {safeSeeAll.title}
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Featured post */}
        <article>
          {safeFeaturedPost ? (
            <>
              <img
                alt={safeFeaturedPost.title}
                className="w-full md:h-[500px] object-cover rounded-lg"
                src={extractFeaturedImageUrl(safeFeaturedPost)}
              />

              <div className="mt-4">
                <p className="text-xs text-gray-500">
                  {formatPostDate(safeFeaturedPost.date)}
                </p>

                <h3
                  className="mt-1 text-[20px] md:text-[24px] font-semibold"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(safeFeaturedPost.title),
                  }}
                />

                <div
                  className="mt-2 text-gray-700"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(safeFeaturedPost.excerpt),
                  }}
                />

                <a
                  className="mt-3 text-[18px] inline-flex items-center gap-2 text-green-700 font-semibold"
                  href={safeFeaturedPost.link}
                >
                  {readMoreFeatured}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </>
          ) : (
            <div className="w-full md:h-[500px] bg-gray-100 rounded-lg" />
          )}
        </article>

        {/* List Posts */}
        <div className="grid gap-6">
          {safeListPosts.map((post) => (
            <a
              key={post.id}
              className="grid grid-cols-1 md:grid-cols-[40%_60%] gap-4"
              href={post.link}
            >
              <img
                alt={post.title}
                className="object-cover rounded-lg md:h-[200px] h-auto w-full"
                src={extractFeaturedImageUrl(post)}
              />

              <div>
                <div className="text-[11px] text-gray-500">
                  {formatPostDate(post.date)}
                </div>

                <h4
                  className="font-semibold leading-snug"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(post.title),
                  }}
                />

                <div
                  className="text-xs text-gray-700 mt-1 line-clamp-4 leading-6"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(post.excerpt),
                  }}
                />

                <span className="mt-2 inline-flex items-center gap-2 text-green-700 text-xs font-semibold">
                  {readMoreList}
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
