import Link from "next/link";
import Image from "next/image";

export default function Card({ article, compact }) {
  return (
    <div
      className={`bg-white rounded-lg shadow p-4 hover:shadow-lg transition ${
        compact ? "flex gap-3" : ""
      }`}
    >
      {compact && (
        <Image
          src={article.image_url}
          width={120}
          height={80}
          alt={article.title}
          className="object-cover rounded w-28 h-20"
        />
      )}

      <div>
        <h3 className="text-lg font-semibold">{article.title}</h3>

        {!compact && (
          <p className="text-gray-600 text-sm mt-1 line-clamp-3">
            {article.summary}
          </p>
        )}

        <Link href={`/articles/${article.id}`}>
          <span className="text-blue-600 font-medium inline-block mt-2">
            Read more →
          </span>
        </Link>
      </div>
    </div>
  );
}
