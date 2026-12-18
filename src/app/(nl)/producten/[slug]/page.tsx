import { notFound } from "next/navigation";
import { ProductPage } from "@/components/shop/ProductPage";
import { getProduct, getProducts } from "@/lib/catalog";
import { buildProductMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getProducts("nl").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct("nl", (await params).slug);
  return product ? buildProductMetadata("nl", product) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct("nl", (await params).slug);
  if (!product) notFound();
  return <ProductPage locale="nl" product={product} />;
}
