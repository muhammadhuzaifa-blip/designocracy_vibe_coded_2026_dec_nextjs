/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element -- original links and image DOM are retained while destination pages use the HTML compatibility route. */
import featured from "@/content/home-featured.json";

type Post = (typeof featured.posts)[number];

function PostImage({ post }: { post: Post }) {
  return post.image ? (
    <img
      src={post.image}
      alt={post.image_alt || post.title}
      loading="lazy"
      decoding="async"
    />
  ) : (
    <span>{post.category}</span>
  );
}

function PostCard({
  post,
  featuredPost = false,
}: {
  post: Post;
  featuredPost?: boolean;
}) {
  return (
    <a className={featuredPost ? "post post--feature" : "post"} href={post.url}>
      <div className="post__img">
        <PostImage post={post} />
      </div>
      <div className="post__text">
        <span className="post__cat">
          {featuredPost ? `Featured guide · ${post.category}` : post.category}
        </span>
        <h3>{post.title}</h3>
        {featuredPost && <span className="post__more">Read the guide →</span>}
      </div>
    </a>
  );
}

export function BlogPosts() {
  const [lead, ...others] = featured.posts;
  if (!lead)
    return (
      <a className="btn btn--black tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-full tw:px-7 tw:py-3.5 tw:text-base tw:leading-none tw:font-[650] tw:whitespace-nowrap tw:transition-[background,color,box-shadow,transform] tw:duration-300 tw:ease-[var(--ease)] tw:active:scale-[.97] tw:bg-[var(--ink)] tw:text-white tw:hover:bg-[#2a2a2a]" href="/blog/">
        Browse all articles
      </a>
    );
  return (
    <div className="posts">
      <PostCard post={lead} featuredPost />
      <div className="posts__side">
        {others.map((post) => (
          <PostCard key={post.url} post={post} />
        ))}
      </div>
    </div>
  );
}
