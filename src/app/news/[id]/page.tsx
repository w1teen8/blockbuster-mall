import { NewsDetailScreen } from "@/components/news/NewsDetailScreen";
import { blockbusterNews } from "@/data/blockbuster/news";

export function generateStaticParams() {
  return blockbusterNews.map((article) => ({ id: article.id }));
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <NewsDetailScreen articleId={id} />;
}
