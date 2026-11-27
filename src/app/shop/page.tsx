
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
};

export default async function ShopPage() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("id, name, description, price")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("CraftNest Shop Error:", error);
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] px-5 py-14">
      <div className="mx-auto max-w-6xl">

        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-[#C97955]">
            CraftNest Digital Store
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#244B3C]">
            DIY PDF Guides
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover creative DIY guides and bring your ideas to life.
          </p>
        </div>

        {error ? (
          <p className="mt-12 text-center text-red-600">
            Products could not be loaded. Please try again later.
          </p>
        ) : !products || products.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-white p-10 text-center shadow">
            <h2 className="text-xl font-bold text-[#244B3C]">
              No Products Available Yet
            </h2>
            <p className="mt-2 text-gray-600">
              New DIY PDF guides are coming soon!
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {(products as Product[]).map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-44 items-center justify-center bg-[#E9E3D7]">
                  <span className="text-6xl">📄</span>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold text-[#244B3C]">
                    {product.name}
                  </h2>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-gray-600">
                    {product.description || "A creative CraftNest PDF guide."}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#244B3C]">
                      ₹{Number(product.price).toFixed(2)}
                    </span>

                    <span className="rounded-lg bg-[#244B3C] px-4 py-2 text-sm font-semibold text-white">
                      Coming Soon
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
