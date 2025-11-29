import Image from "next/image";

export const revalidate = 60;

export async function generateStaticParams() {
  const res = await fetch(
    "https://api.spaceflightnewsapi.net/v4/articles?limit=10"
  );
  const data = await res.json();

  return data.results.map((art) => ({
    id: art.id.toString(),
  }));
}

export default async function ArticlePage({ params }) {
  const { id } = await params;
  const res = await fetch(
    `https://api.spaceflightnewsapi.net/v4/articles/${id}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) {
    return <p className="p-6">Article not found.</p>;
  }

  const article = await res.json();

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>

      <Image
        src={article.image_url}
        width={1000}
        height={500}
        alt={article.title}
        className="rounded-lg w-full object-cover"
      />

      <p className="mt-4 text-gray-800 leading-relaxed">{article.summary}</p>

      <a
        href={article.url}
        target="_blank"
        className="text-blue-600 mt-4 inline-block font-medium"
      >
        Read original source →
      </a>
    </div>
  );
}
