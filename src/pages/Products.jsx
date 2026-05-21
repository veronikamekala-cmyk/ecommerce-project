import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";
import { useParams, Link } from "react-router-dom";

function Products() {

    const { addToCart } = useContext(CartContext);

    const { category } = useParams();

    const [search, setSearch] = useState("");

    const allProducts = {
        watches: [
            { id: 1, name: "Luxury Watch", price: "₹999", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", rating: "⭐⭐⭐⭐⭐" },
            { id: 2, name: "Classic Watch", price: "₹1299", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12", rating: "⭐⭐⭐⭐" },
            { id: 3, name: "Silver Watch", price: "₹899", image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56", rating: "⭐⭐⭐⭐⭐" },
            { id: 4, name: "Digital Watch", price: "₹699", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314", rating: "⭐⭐⭐⭐" },
            { id: 5, name: "Sport Watch", price: "₹799", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3", rating: "⭐⭐⭐⭐⭐" },
        ],

        fashion: [
            { id: 6, name: "Premium Jacket", price: "₹1199", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab", rating: "⭐⭐⭐⭐⭐" },
            { id: 7, name: "Stylish Hoodie", price: "₹899", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7", rating: "⭐⭐⭐⭐" },
            { id: 8, name: "Oversized Shirt", price: "₹699", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf", rating: "⭐⭐⭐⭐⭐" },
            { id: 9, name: "Denim Jacket", price: "₹999", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246", rating: "⭐⭐⭐⭐" },
            { id: 10, name: "Casual T-Shirt", price: "₹499", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b", rating: "⭐⭐⭐⭐⭐" },
            { id: 11, name: "Streetwear Tee", price: "₹399", image: "https://images.unsplash.com/photo-1520975922284-5a0f0f9f6b3f", rating: "⭐⭐⭐⭐" },
        ],

        gadgets: [
            { id: 12, name: "Headphones", price: "₹799", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e", rating: "⭐⭐⭐⭐⭐" },
            { id: 13, name: "Gaming Mouse", price: "₹1299", image: "https://images.unsplash.com/photo-1527814050087-3793815479db", rating: "⭐⭐⭐⭐" },
            { id: 14, name: "Mechanical Keyboard", price: "₹999", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae", rating: "⭐⭐⭐⭐⭐" },
            { id: 15, name: "Bluetooth Speaker", price: "₹899", image: "https://images.unsplash.com/photo-1589003077984-894e133dabab", rating: "⭐⭐⭐⭐" },
            { id: 16, name: "Smart Watch Band", price: "₹299", image: "https://images.unsplash.com/photo-1526178613552-2b45c6c302f0", rating: "⭐⭐⭐⭐⭐" },
        ],

        shoes: [
            { id: 17, name: "Running Shoes", price: "₹999", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", rating: "⭐⭐⭐⭐⭐" },
            { id: 18, name: "Sneakers", price: "₹1299", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772", rating: "⭐⭐⭐⭐" },
            { id: 19, name: "Sports Shoes", price: "₹1499", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519", rating: "⭐⭐⭐⭐⭐" },
            { id: 20, name: "White Sneakers", price: "₹899", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5", rating: "⭐⭐⭐⭐" },
            { id: 21, name: "Casual Shoes", price: "₹799", image: "https://images.unsplash.com/photo-1528701800489-20be3c1fda9b", rating: "⭐⭐⭐⭐⭐" },
        ],

        girls: [
            { id: 22, name: "Cute Handbag", price: "₹1499", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3", rating: "⭐⭐⭐⭐⭐" },
            { id: 23, name: "Makeup Kit", price: "₹1299", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796", rating: "⭐⭐⭐⭐" },
            { id: 24, name: "Stylish Heels", price: "₹999", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2", rating: "⭐⭐⭐⭐⭐" },
            { id: 25, name: "Party Dress", price: "₹1999", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c", rating: "⭐⭐⭐⭐" },
            { id: 26, name: "Perfume", price: "₹699", image: "https://images.unsplash.com/photo-1541643600914-78b084683601", rating: "⭐⭐⭐⭐⭐" },
            { id: 27, name: "Skincare Kit", price: "₹899", image: "https://images.unsplash.com/photo-1612810436541-336d1f6c0d3f", rating: "⭐⭐⭐⭐" },
        ],
    };

    const products =
        category && allProducts[category]
            ? allProducts[category]
            : Object.values(allProducts).flat();

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-950 text-white px-6 md:px-10 py-20">

            <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-10 capitalize">

                {category ? category : "Trending"} Products

            </h1>

            {/* Search */}
            <div className="max-w-2xl mx-auto mb-16">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-800 rounded-2xl px-6 py-4 text-white outline-none focus:border-cyan-400"
                />

            </div>

            {/* Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (

                        <motion.div
                            key={product.id}
                            whileHover={{ scale: 1.05 }}
                            className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-[35px] overflow-hidden shadow-2xl"
                        >

                            {/* Wishlist */}
                            <button className="absolute top-4 right-4 z-10 bg-white text-black p-2 rounded-full hover:scale-110 transition">
                                ❤️
                            </button>

                            {/* Discount Badge */}
                            <span className="absolute top-4 left-4 z-10 bg-red-500 px-3 py-1 rounded-full text-sm font-bold">
                                20% OFF
                            </span>

                            <Link to={`/product/${product.id}`}>

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-80 w-full object-cover hover:scale-110 transition duration-500"
                                />

                            </Link>

                            <div className="p-8">

                                <div className="flex justify-between items-center">

                                    <h2 className="text-2xl md:text-3xl font-bold">
                                        {product.name}
                                    </h2>

                                    <span className="bg-cyan-400 text-black px-4 py-1 rounded-full text-sm font-bold">
                                        NEW
                                    </span>

                                </div>

                                {/* Rating */}
                                <p className="text-yellow-400 mt-3 text-lg">
                                    {product.rating}
                                </p>

                                {/* Price */}
                                <p className="text-cyan-400 text-2xl mt-3 font-bold">
                                    {product.price}
                                </p>

                                {/* Add to Cart */}
                                <button
                                    onClick={() => {
                                        addToCart(product);
                                        toast.success("Added to Cart");
                                    }}
                                    className="mt-8 w-full bg-cyan-400 text-black py-4 rounded-2xl font-bold hover:bg-cyan-300 transition"
                                >
                                    Add To Cart
                                </button>

                            </div>

                        </motion.div>

                    ))

                ) : (

                    <div className="col-span-full text-center mt-20">

                        <h2 className="text-4xl font-bold text-red-400">
                            No Products Found
                        </h2>

                        <p className="text-gray-400 mt-4 text-lg">
                            Try searching with another product name
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Products;