import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f3f3]">
      <Header />

      <section className="px-5 py-6">
        <h2 className="text-[58px] font-bold leading-none mb-5">
          New Item
        </h2>

        <div className="grid grid-cols-2 gap-[2px] bg-[#d9d9d9]">
          {products.filter((product) => product !== undefined).map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              image={product.image}
              price={product.price}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
