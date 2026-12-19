
import { useState } from "react";
import { ShoppingBag } from "lucide-react";

const ProductCard = ({ product, onAdd }) => {
    
    const [selectedSize, setSelectedSize] = useState("");

    const discount = Math.round(
        ((product.mrp - product.price) / product.mrp) * 100
    );

    const handleAdd = () => {
        if (!selectedSize) return;

        onAdd(product, Number(selectedSize));
        setSelectedSize("");
    };

    return (
        <article className="group">
            <div className="relative bg-[#EFEEE9] rounded-sm overflow-hidden aspect-[4/5]">

                <img
                    src={product.image}
                    alt={`${product.brand} ${product.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 bg-white px-3 py-1 text-xs font-semibold">
                    -{discount}%
                </span>

                <span className="absolute top-3 right-3 text-xs font-medium bg-white/90 px-2 py-1">
                    {product.category}
                </span>
            </div>

            <div className="pt-4 space-y-2">
                <p className="text-xs text-gray-500 uppercase tracking-widest">
                    {product.brand}
                </p>

                <h3 className="font-semibold text-base">
                    {product.name}
                </h3>

                <div className="flex items-center gap-2">
                    <span className="font-bold">
                        ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                        ₹{product.mrp.toLocaleString("en-IN")}
                    </span>
                </div>

                <p className="text-xs text-gray-500">
                    {product.color}
                </p>

                <div className="pt-2">
                    <label
                        htmlFor={`size-${product.id}`}
                        className="block text-xs font-semibold mb-2"
                    >
                        SELECT SIZE (UK)
                    </label>

                    <select
                        id={`size-${product.id}`}
                        value={selectedSize}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        className="w-full border border-black/15 bg-white p-2.5 text-sm rounded-sm focus:outline-none focus:border-[#E45B35]"
                    >
                        <option value="">Choose size</option>

                        {product.sizes.map((size) => (
                            <option key={size} value={size}>
                                UK {size}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={handleAdd}
                    disabled={!selectedSize}
                    className="w-full mt-2 flex items-center justify-center gap-2 bg-[#1C1C1C] text-white py-3 text-sm font-semibold hover:bg-[#E45B35] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                    <ShoppingBag size={16} />
                    Add to Bag
                </button>
            </div>
        </article>
    );
}

export default ProductCard;
