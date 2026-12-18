import Link from "next/link";
import { formatDate } from "@/lib/utils";
import ReadingTime from "./ReadingTime";
import { categoryLabels, type PostCategory } from "@/lib/categories";

interface PostCardProps {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: Date | string;
  readingMinutes: number;
  tokenCount: number;
  category: PostCategory;
}

export default function PostCard({
  title,
  slug,
  excerpt,
  publishedAt,
  readingMinutes,
  tokenCount,
  category,
}: PostCardProps) {
  return (
    <article className="post-list-item">
      <div className="site-micro flex flex-wrap items-center justify-between gap-2 mb-3">
      <time className="tabular-nums">
        {formatDate(publishedAt)}
      </time>
      <span className="post-category">
        [{categoryLabels[category].toLowerCase()}]
      </span>
      </div>
      <h2 className="text-[1.3rem] font-medium mb-2 tracking-tight leading-snug">
        <Link href={`/posts/${slug}`} className="hover:opacity-60 transition-opacity">
          {title}
        </Link>
      </h2>
      {excerpt.trim() && (
        <p className="line-clamp-2 whitespace-pre-line text-[#555] text-[0.95rem] leading-relaxed">{excerpt.trim()}</p>
      )}
      <ReadingTime minutes={readingMinutes} tokens={tokenCount} />
    </article>
  );
}
