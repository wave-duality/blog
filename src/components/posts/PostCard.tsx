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
    <article className="mb-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
      <time className="text-[0.8rem] text-[#999] tabular-nums tracking-wide">
        {formatDate(publishedAt)}
      </time>
      <span className="rounded border border-[#dfe5dc] bg-[#f5f7f3] px-1.5 py-0.5 text-[0.68rem] leading-none tracking-wide text-[#62705b]">
        {categoryLabels[category]}
      </span>
      </div>
      <h2 className="text-[1.15rem] font-medium mb-1 tracking-tight leading-snug">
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
