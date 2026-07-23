import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  image: string;
  price: number;
};

export default function ProductCard({
  id,
  name,
  image,
  price,
}: ProductCardProps) {
  return (
    <Link href={`/products/${id}`} className="block">
      <div className="bg-white border border-gray-300 hover:opacity-90 transition">
        <div className="relative aspect-square bg-[#f8f8f8]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-contain p-5"
          />
        </div>

        <div className="p-3">
          <div className="inline-block bg-gray-300 text-white text-[11px] px-2 py-1">
            RIIZE OFFICIAL MD
          </div>

          <p className="mt-3 text-[15px] leading-5">
            {name}
          </p>

          <p className="mt-3 text-[22px] font-bold">
            ¥{price}
            <span className="text-base font-normal">
              （税込）
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
