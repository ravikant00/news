import Image from "next/image";
import Card from "../components/Card";

export const revalidate = 60;

export default async function HomePage() {
  const res = await fetch(
    "https://api.spaceflightnewsapi.net/v4/articles?limit=10",
    { next: { revalidate: 60 } }
  );
  const data = await res.json();
  const articles = data.results;

  const [hero, ...rest] = articles;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-lg shadow overflow-hidden">
          <Image
            src={hero.image_url}
            width={1200}
            height={600}
            alt={hero.title}
            className="w-full h-64 md:h-96 object-cover"
          />

          <div className="p-4">
            <h1 className="text-xl md:text-3xl font-bold">{hero.title}</h1>
            <p className="text-gray-700 mt-2">{hero.summary}</p>
            <a
              href={`/articles/${hero.id}`}
              className="text-blue-600 mt-3 inline-block font-medium"
            >
              Read more →
            </a>
          </div>
        </div>

        <div className="space-y-4">
          {rest.slice(0, 4).map((article) => (
            <Card key={article.id} article={article} compact />
          ))}
        </div>
      </section>

      <h2 className="text-2xl font-bold mt-10 mb-4">Latest News</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <Card key={article.id} article={article} compact={true} />
        ))}
      </div>
    </div>
  );
}
