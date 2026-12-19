
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import products from "../data/products";
import ProductCard from "../components/ProductCard.jsx";
import { useCart } from "../context/CartContext.jsx";

const Products = () => {

  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const categories = [
    "All",
    "Running",
    "Lifestyle",
    "Training",
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((product) =>
        `${product.brand} ${product.name} ${product.category}`
          .toLowerCase()
          .includes(query)
      );
    }

    // Category filter
    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // Sorting
    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "discount") {
      result.sort(
        (a, b) =>
          (b.mrp - b.price) / b.mrp -
          (a.mrp - a.price) / a.mrp
      );
    }

    return result;
  }, [search, category, sort]);

  return (
    <main>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pt-12 md:pt-20 pb-12">

        <p className="text-xs tracking-[0.3em] font-semibold text-[#E45B35] mb-5">
          THE ART OF MOVEMENT — EST. 2026
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

          <div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
              FIND YOUR
              <br />
              <span className="text-[#E45B35]">NEXT STEP.</span>
            </h1>

            <p className="mt-6 text-gray-600 max-w-md text-sm md:text-base leading-relaxed">
              Footwear that moves with you. Explore a curated
              collection designed for every version of yourself.
            </p>
          </div>

          <div className="text-sm text-gray-500">
            COLLECTION NO. 01 / 2026
          </div>

        </div>
      </section>

      {/* Collection banner */}
      <section className="mx-5 md:mx-10 bg-[#E7E3D9] min-h-[180px] md:min-h-[240px] flex items-center justify-between px-7 md:px-16 mb-12 overflow-hidden">

        <div>
          <p className="text-xs tracking-[0.2em] mb-3">
            CURATED FOR EVERYDAY
          </p>

          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            WALK YOUR WAY.
          </h2>
        </div>

        <span className="text-7xl md:text-9xl font-black text-[#D5CFC2]">
          01
        </span>
      </section>

      {/* Products */}
      <section
        id="products"
        className="max-w-[1440px] mx-auto px-5 md:px-10"
      >
        <div className="flex flex-col gap-6">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">

            <div>
              <p className="text-xs text-[#E45B35] tracking-widest font-semibold mb-2">
                THE COLLECTION
              </p>

              <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                EVERYDAY ICONS
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                {filteredProducts.length} products to explore
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="search"
                  placeholder="Search sneakers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search products"
                  className="w-full sm:w-56 pl-10 pr-3 py-3 bg-white border border-black/10 text-sm focus:outline-none focus:border-[#E45B35]"
                />
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="px-4 py-3 bg-white border border-black/10 text-sm focus:outline-none focus:border-[#E45B35]"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
              </select>

            </div>
          </div>

          {/* Category filters */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-5 py-2.5 text-sm whitespace-nowrap border transition-colors ${
                  category === item
                    ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                    : "bg-transparent border-black/15 hover:border-black"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Product grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10 mt-4">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}

            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="text-xl font-bold">
                No sneakers found.
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Try another search or category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 text-[#E45B35] underline text-sm"
              >
                Clear filters
              </button>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}

export default Products;
