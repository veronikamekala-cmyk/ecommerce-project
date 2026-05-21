import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    const handlePayment = () => {

        toast.success("Payment Successful");

        navigate("/");
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 px-4">

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl w-full max-w-lg shadow-2xl text-white">

                <h1 className="text-5xl font-extrabold text-center mb-8">
                    Checkout
                </h1>

                <input
                    type="text"
                    placeholder="Card Holder Name"
                    className="w-full p-4 rounded-xl mb-4 text-black outline-none"
                />

                <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full p-4 rounded-xl mb-4 text-black outline-none"
                />

                <div className="flex gap-4">

                    <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full p-4 rounded-xl mb-4 text-black outline-none"
                    />

                    <input
                        type="text"
                        placeholder="CVV"
                        className="w-full p-4 rounded-xl mb-4 text-black outline-none"
                    />

                </div>

                <button
                    onClick={handlePayment}
                    className="w-full bg-cyan-400 text-black py-4 rounded-xl font-bold text-lg hover:bg-cyan-300 transition"
                >
                    Pay Now
                </button>

            </div>

        </div>
    );
}

export default Checkout;