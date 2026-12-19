import { Link } from "react-router-dom";
import { ShoppingBag, Search } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
    const { itemCount } = useCart();

    return (
        <header className="sticky top-0 z-50 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-black/10">
            <nav className="max-w-[1440px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between">

                <Link to="/" className="text-2xl font-black tracking-tighter">
                    SOLEFORM<span className="text-[#E45B35]">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-9 text-sm font-medium">
                    <Link to="/" className="hover:text-[#E45B35]">
                        Shop All
                    </Link>
                    <a href="#products" className="hover:text-[#E45B35]">
                        Collection
                    </a>
                    <a href="#footer" className="hover:text-[#E45B35]">
                        About
                    </a>
                </div>

                <div className="flex items-center gap-5">
                    <a href="#products" aria-label="Search products">
                        <Search size={21} />
                    </a>

                    <Link
                        to="/bag"
                        className="relative"
                        aria-label={`Shopping bag, ${itemCount} items`}
                    >
                        <ShoppingBag size={23} />

                        {itemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-[#E45B35] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                                {itemCount}
                            </span>
                        )}
                    </Link>
                </div>

            </nav>
        </header>
    );
}

export default Navbar;