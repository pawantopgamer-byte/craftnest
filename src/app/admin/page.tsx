

"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  file_path: string;
  is_published: boolean;
  created_at: string;
};

export default function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [message, setMessage] = useState("");

  const supabase = createClient();

  async function loadProducts() {
    setLoadingProducts(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Could not load products: " + error.message);
    } else {
      setProducts((data || []) as Product[]);
    }

    setLoadingProducts(false);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!file || !name.trim() || !price || Number(price) <= 0) {
      setMessage("Please enter valid product details and PDF.");
      return;
    }

    if (
      file.type !== "application/pdf" ||
      file.size > 10 * 1024 * 1024
    ) {
      setMessage("Upload a PDF smaller than 10 MB.");
      return;
    }

    setLoading(true);

    const filePath = `${crypto.randomUUID()}.pdf`;

    try {
      const { data: uploadData, error: uploadError } =
        await supabase.storage
          .from("product-pdfs")
          .upload(filePath, file, {
            contentType: "application/pdf",
            upsert: false,
          });

      if (uploadError) throw uploadError;

      const { error: insertError } = await supabase
        .from("products")
        .insert({
          name: name.trim(),
          description: description.trim(),
          price: Number(price),
          file_path: uploadData.path,
          is_published: false,
        });

      if (insertError) {
        await supabase.storage
          .from("product-pdfs")
          .remove([filePath]);

        throw insertError;
      }

      setMessage("Product uploaded successfully!");
      setName("");
      setPrice("");
      setDescription("");
      setFile(null);

      const input = document.getElementById(
        "pdf-file"
      ) as HTMLInputElement;

      if (input) input.value = "";

      await loadProducts();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";

      setMessage("Upload failed: " + errorMessage);
    } finally {
      setLoading(false);
    }
  }

  async function togglePublish(product: Product) {
    setMessage("");

    const { error } = await supabase
      .from("products")
      .update({ is_published: !product.is_published })
      .eq("id", product.id);

    if (error) {
      setMessage("Update failed: " + error.message);
      return;
    }

    setMessage("Product status updated!");
    await loadProducts();
  }

  async function deleteProduct(product: Product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) return;

    setMessage("");

    const { error: storageError } = await supabase.storage
      .from("product-pdfs")
      .remove([product.file_path]);

    if (storageError) {
      setMessage("PDF deletion failed: " + storageError.message);
      return;
    }

    const { error: deleteError } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (deleteError) {
      setMessage("Product deletion failed: " + deleteError.message);
      return;
    }

    setMessage("Product deleted successfully!");
    await loadProducts();
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] px-5 py-12">
      <div className="mx-auto max-w-4xl">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#244B3C]">
              CraftNest Admin
            </h1>
            <p className="mt-2 text-gray-600">
              Manage your digital PDF products.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-[#244B3C] px-4 py-2 font-semibold text-[#244B3C]"
          >
            Logout
          </button>
        </div>

        {message && (
          <p
            role="status"
            className="mt-5 rounded-lg bg-white p-4 text-sm font-medium text-[#244B3C]"
          >
            {message}
          </p>
        )}

        {/* ADD PRODUCT FORM */}

        <section className="mt-8 rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-5 text-2xl font-bold text-[#244B3C]">
            Add New PDF Product
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block font-semibold">
                PDF Product Name *
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border p-3"
                placeholder="Paper Flower Guide"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Price (₹) *
              </label>
              <input
                type="number"
                min="1"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-lg border p-3"
                placeholder="99"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border p-3"
                rows={4}
                placeholder="Describe your PDF guide..."
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Upload PDF *
              </label>
              <input
                id="pdf-file"
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) =>
                  setFile(e.target.files?.[0] || null)
                }
                className="w-full rounded-lg border p-3"
                required
              />
              <p className="mt-1 text-sm text-gray-500">
                Maximum file size: 10 MB
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#244B3C] px-5 py-3 font-semibold text-white disabled:opacity-50"
            >
              {loading ? "Uploading..." : "Add Product"}
            </button>
          </form>
        </section>

        {/* PRODUCT LIST */}

        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold text-[#244B3C]">
            Manage Products ({products.length})
          </h2>

          {loadingProducts ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <div className="rounded-xl bg-white p-6 text-gray-600">
              No products found.
            </div>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl bg-white p-5 shadow"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-[#244B3C]">
                        {product.name}
                      </h3>

                      <p className="mt-1 font-semibold">
                        ₹{Number(product.price).toFixed(2)}
                      </p>

                      {product.description && (
                        <p className="mt-2 text-sm text-gray-600">
                          {product.description}
                        </p>
                      )}

                      <p className="mt-2 text-xs text-gray-400">
                        {product.file_path}
                      </p>

                      <span
                        className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          product.is_published
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {product.is_published
                          ? "Published"
                          : "Unpublished"}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => togglePublish(product)}
                        className="rounded-lg bg-[#244B3C] px-4 py-2 text-sm font-semibold text-white"
                      >
                        {product.is_published
                          ? "Unpublish"
                          : "Publish"}
                      </button>

                      <button
                        onClick={() => deleteProduct(product)}
                        className="rounded-lg border border-red-500 px-4 py-2 text-sm font-semibold text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
