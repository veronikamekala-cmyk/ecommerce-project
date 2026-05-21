import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {

    const { addToCart } = useContext(CartContext);

    const { id } = useParams();

    const products = [
        {
            id: 1,
            name: "Luxury Watch",
            price: "₹2999",
            image:
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
            description:
                "Premium luxury smartwatch with modern futuristic design.",
        },

        {
            id: 2,
            name: "Premium Jacket",
            price: "₹3499",
            image:
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
            description:
                "Stylish fashion jacket with premium fabric quality.",
        },

        {
            id: 3,
            name: "Headphones",
            price: "₹1499",
            image:
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
            description:
                "High quality wireless headphones with deep bass sound.",
        },

        {
            id: 4,
            name: "Running Shoes",
            price: "₹1999",
            image:
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
            description:
                "Comfortable running shoes designed for daily performance.",
        },
    ];

    const product = products.find(
        (item) => item.id === Number(id)
    );

    return (
        <div className="min-h-screen bg-gray-950 text-white px-10 py-20">

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                <img
                    src={product.image}
                    alt={product.name}
                    className="rounded-[40px] shadow-2xl"
                />

                <div>

                    <h1 className="text-6xl font-extrabold">

                        {product.name}

                    </h1>

                    <p className="text-cyan-400 text-3xl mt-6">

                        {product.price}

                    </p>

                    <p className="text-gray-400 text-xl mt-8 leading-relaxed">

                        {product.description}

                    </p>

                    <button
                        onClick={() => {
                            addToCart(product);
                            toast.success("Added to Cart");
                        }}
                        className="mt-10 bg-cyan-400 text-black px-10 py-5 rounded-2xl font-bold hover:scale-105 transition"
                    >

                        Add To Cart

                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;