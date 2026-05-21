import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="bg-gray-950 text-white min-h-screen">

            {/* Hero Section */}
            <section className="grid md:grid-cols-2 items-center px-10 py-20 gap-16 max-w-7xl mx-auto">

                {/* Left */}
                <div>

                    <p className="text-cyan-400 text-lg mb-4">
                        FUTURE OF SHOPPING
                    </p>

                    <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">

                        Discover
                        <span className="text-cyan-400">
                            {" "}Premium
                        </span>

                        <br />

                        Products

                    </h1>

                    <p className="text-gray-400 text-xl mt-8 leading-relaxed">

                        Explore futuristic gadgets, fashion and accessories
                        with premium quality and modern design.

                    </p>

                    <div className="flex gap-5 mt-10">

                        <Link to="/products">

                            <button className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300">

                                Shop Now

                            </button>

                        </Link>

                        <Link to="/products">

                            <button className="border border-gray-700 px-8 py-4 rounded-2xl hover:bg-gray-900 transition">

                                Explore

                            </button>

                        </Link>

                    </div>

                </div>

                {/* Right */}
                <div className="relative">

                    <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

                    <img
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                        alt="product"
                        className="relative rounded-[40px] shadow-2xl hover:scale-105 transition duration-500"
                    />

                </div>

            </section>

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-10 py-20">

                <h2 className="text-5xl font-bold text-center mb-16">

                    Shop By Category

                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    <Link to="/products/watches">

                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-3xl text-center hover:-translate-y-2 transition duration-300 border border-gray-800 cursor-pointer">

                            <h3 className="text-2xl font-bold">
                                Watches
                            </h3>

                        </div>

                    </Link>

                    <Link to="/products/fashion">

                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-3xl text-center hover:-translate-y-2 transition duration-300 border border-gray-800 cursor-pointer">

                            <h3 className="text-2xl font-bold">
                                Fashion
                            </h3>

                        </div>

                    </Link>

                    <Link to="/products/gadgets">

                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-3xl text-center hover:-translate-y-2 transition duration-300 border border-gray-800 cursor-pointer">

                            <h3 className="text-2xl font-bold">
                                Gadgets
                            </h3>

                        </div>

                    </Link>

                    <Link to="/products/shoes">

                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-3xl text-center hover:-translate-y-2 transition duration-300 border border-gray-800 cursor-pointer">

                            <h3 className="text-2xl font-bold">
                                Shoes
                            </h3>

                        </div>

                    </Link>

                </div>

            </section>

            {/* Banner */}
            <section className="max-w-6xl mx-auto px-10 pb-20">

                <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[40px] p-16 text-center shadow-2xl">

                    <h2 className="text-6xl font-extrabold text-black">

                        50% OFF

                    </h2>

                    <p className="text-black text-2xl mt-6">

                        Exclusive premium collection sale this week

                    </p>

                    <Link to="/products">

                        <button className="mt-10 bg-black text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition">

                            Start Shopping

                        </button>

                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Home;