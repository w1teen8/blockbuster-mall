import { StoreDetailScreen } from "@/components/stores/StoreDetailScreen";
import { blockbusterStores } from "@/data/blockbuster/stores";

export function generateStaticParams() {
  return blockbusterStores.map((store) => ({ id: store.id }));
}

export default async function StoreDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <StoreDetailScreen storeId={id} />;
}
