import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Cart() {

    const {
        cartItems,
        removeFromCart,
        setCartItems,
    } = useContext(CartContext);

    const navigate = useNavigate();

    // Calculate Total
    const totalPrice = cartItems.reduce((total, item) => {
        return total + Number(item.price.replace("₹", ""));
    }, 0);

    // Clear Cart
    const clearCart = () => {
        setCartItems([]);
        toast.success("Cart Cleared");
    };

    // Checkout
    const handleCheckout = () => {

        toast.success("Redirecting to Checkout");

        navigate("/checkout");
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white px-6 md:px-10 py-20">

            <h1 className="text-6xl font-extrabold mb-16 text-center">

                Your Cart

            </h1>

            {cartItems.length === 0 ? (

                <div className="text-center mt-20">

                    <h2 className="text-3xl font-bold">
                        Cart is Empty
                    </h2>

                    <p className="text-gray-400 mt-4">
                        Add some products to continue shopping
                    </p>

                </div>

            ) : (

                <div className="max-w-6xl mx-auto">

                    {/* Cart Items */}
                    <div className="grid gap-8">

                        {cartItems.map((item, index) => (

                            <div
                                key={index}
                                className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-[30px] p-6 flex flex-col md:flex-row items-center gap-8"
                            >

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-48 h-48 object-cover rounded-2xl"
                                />

                                <div className="flex-1">

                                    <h2 className="text-4xl font-bold">
                                        {item.name}
                                    </h2>

                                    <p className="text-cyan-400 text-2xl mt-4">
                                        {item.price}
                                    </p>

                                    <button
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }
                                        className="mt-8 bg-red-500 px-6 py-3 rounded-2xl font-bold hover:bg-red-400 transition"
                                    >

                                        Remove Item

                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* Total Section */}
                    <div className="mt-16 bg-white/5 border border-white/10 rounded-[30px] p-10 text-center">

                        <h2 className="text-4xl font-bold mb-6">
                            Total: ₹{totalPrice}
                        </h2>

                        <div className="flex flex-col md:flex-row justify-center gap-6">

                            <button
                                onClick={clearCart}
                                className="bg-red-500 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-red-400 transition"
                            >
                                Clear Cart
                            </button>

                            <button
                                onClick={handleCheckout}
                                className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-bold text-lg hover:bg-cyan-300 transition"
                            >
                                Proceed to Checkout
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Cart;