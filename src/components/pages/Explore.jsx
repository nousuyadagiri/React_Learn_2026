import React, { useState, useEffect } from "react";
import { apiFetch } from "../../api/client";
import { useToast } from "../context/ToastProvider";
import { Search, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE = 6;

const Explore = () => {
  const toast = useToast();

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState(() => new Set());

  // Debounce search: wait 300ms after the user stops typing before calling the API
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1); // Reset to page 1 when search query changes
    }, 300);
    return () => clearTimeout(timer); // Cleanup previous timer on every keystroke
  }, [searchInput]);

  // Fetch products from DummyJSON whenever page or debouncedSearch changes
  useEffect(() => {
    let cancelled = false; // Prevents state updates if the component unmounts mid-request

    const loadProducts = async () => {
      setLoading(true);
      try {
        const skip = (page - 1) * PAGE_SIZE;
        const endpoint = debouncedSearch
          ? `/products/search?q=${encodeURIComponent(debouncedSearch)}&limit=${PAGE_SIZE}&skip=${skip}`
          : `/products?limit=${PAGE_SIZE}&skip=${skip}`;

        const data = await apiFetch(endpoint);
        if (!cancelled) {
          setProducts(data.products || []);
          setTotal(data.total || 0);
        }
      } catch (err) {
        if (!cancelled) {
          toast.error(err.message || "Failed to load items");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [page, debouncedSearch, toast]);

  // Optimistic UI toggle for saving items
  const toggleSave = (product) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
        toast.info(`Removed "${product.title}" from saved`);
      } else {
        next.add(product.id);
        toast.success(`Saved "${product.title}"`);
      }
      return next;
    });
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="space-y-8">
      {/* Header & Search */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
            Explore
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Catalog &amp; Search
          </h1>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-white/[0.04] border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl pl-10 pr-3.5 py-2 text-sm text-white placeholder:text-zinc-500 transition-colors"
          />
        </div>
      </section>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 space-y-3 animate-pulse"
            >
              <div className="h-40 rounded-xl bg-white/5" />
              <div className="h-4 w-2/3 rounded bg-white/5" />
              <div className="h-3 w-full rounded bg-white/5" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-10 text-center">
          <p className="text-sm text-zinc-400">
            No results found for &ldquo;{debouncedSearch}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((item) => {
            const isSaved = savedIds.has(item.id);
            return (
              <div
                key={item.id}
                className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/30 rounded-2xl p-4 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative h-40 rounded-xl overflow-hidden bg-[#09090f] mb-3">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => toggleSave(item)}
                      aria-label={isSaved ? "Remove bookmark" : "Bookmark item"}
                      className={`absolute top-2.5 right-2.5 p-2 rounded-lg backdrop-blur-md border transition-colors ${
                        isSaved
                          ? "bg-indigo-600 border-indigo-500 text-white"
                          : "bg-black/50 border-white/10 text-zinc-300 hover:text-white"
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm font-semibold text-white line-clamp-1">
                      {item.title}
                    </h2>
                    <span className="text-xs font-semibold text-indigo-300 shrink-0">
                      ${item.price}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-500">
                  <span className="capitalize">{item.category}</span>
                  <span>Rating: {item.rating}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {!loading && total > PAGE_SIZE && (
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <p className="text-xs text-zinc-400">
            Page {page} of {totalPages} ({total} items)
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] disabled:opacity-40 text-xs font-medium text-zinc-200 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] disabled:opacity-40 text-xs font-medium text-zinc-200 transition-colors"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;
