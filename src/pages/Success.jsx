import { Link } from "react-router-dom";

function Success() {

    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 px-4">

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-12 rounded-3xl text-center text-white shadow-2xl max-w-lg">

                <h1 className="text-7xl mb-6">
                    🎉
                </h1>

                <h2 className="text-5xl font-extrabold mb-6">
                    Order Successful
                </h2>

                <p className="text-xl text-gray-100 mb-10">
                    Your payment has been completed successfully.
                </p>

                <Link
                    to="/"
                    className="bg-white text-green-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-200 transition"
                >
                    Continue Shopping
                </Link>

            </div>

        </div>
    );
}

export default Success;