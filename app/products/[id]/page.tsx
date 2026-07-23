import { products } from "@/data/products";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">

      <Link
        href="/"
        className="block px-5 py-4 text-sm"
      >
        ← Back
      </Link>

      <div className="relative aspect-square bg-[#f8f8f8]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-8"
        />
      </div>

      <section className="px-5 py-6">

        <p className="text-xs text-gray-500 uppercase">
          {product.category}
        </p>

        <h1 className="mt-2 text-2xl font-bold leading-8">
          {product.name}
        </h1>

        <p className="mt-4 text-3xl font-bold">
          ¥{product.price}
          <span className="text-base font-normal">
            （税込）
          </span>
        </p>

        {product.soldOut && (
          <div className="mt-5 inline-block border border-red-500 text-red-500 px-3 py-1 text-sm">
            END OF SALE
          </div>
        )}

        <hr className="my-8" />

        <h2 className="font-bold text-lg">
          商品説明
        </h2>

        <p className="mt-3 whitespace-pre-line leading-7 text-gray-700">
          {product.description}
        </p>

        <hr className="my-8" />

        <h2 className="font-bold text-lg">
          サイズ
        </h2>

        <p className="mt-3 whitespace-pre-line">
          {product.size}
        </p>

        <hr className="my-8" />

        <h2 className="font-bold text-lg">
          素材
        </h2>

        <p className="mt-3">
          {product.material}
        </p>

      </section>

    </main>
  );
}
