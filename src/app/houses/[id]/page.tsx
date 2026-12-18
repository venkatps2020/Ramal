import HousePageView from "@/components/HousePageView";

export function generateStaticParams() {
  return Array.from({ length: 16 }, (_, i) => ({ id: String(i + 1) }));
}
export const dynamicParams = false;

export default async function HousePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <HousePageView house={Number(id)} />;
}
