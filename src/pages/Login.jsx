import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

function Login({ setIsLoggedIn }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {

        e.preventDefault();

        if (!email || !password) {
            toast.error("Please fill all fields");
            return;
        }

        toast.success("Login Successful");

        setIsLoggedIn(true);

        navigate("/");
    };

    const handleGoogleLogin = () => {

        toast.success("Google Login Successful");

        setIsLoggedIn(true);

        navigate("/");
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 px-4">

            <form
                onSubmit={handleLogin}
                className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl w-full max-w-md shadow-2xl"
            >

                <h1 className="text-5xl font-extrabold mb-8 text-center text-white">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-4 rounded-xl mb-4 bg-white text-black outline-none"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-4 rounded-xl mb-6 bg-white text-black outline-none"
                />

                <button
                    type="submit"
                    className="w-full bg-cyan-400 text-black py-4 rounded-xl font-bold text-lg hover:bg-cyan-300 transition"
                >
                    Login
                </button>

                <div className="flex items-center my-6">

                    <div className="flex-1 h-[1px] bg-white/30"></div>

                    <p className="px-4 text-white">
                        OR
                    </p>

                    <div className="flex-1 h-[1px] bg-white/30"></div>

                </div>

                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full bg-white text-black py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition flex items-center justify-center gap-3"
                >

                    <img
                        src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
                        alt="Google"
                        className="w-6 h-6"
                    />

                    Continue with Google

                </button>

                <p className="text-center mt-6 text-white">

                    Don’t have an account?{" "}

                    <Link
                        to="/signup"
                        className="text-cyan-300 font-bold hover:underline"
                    >
                        Signup
                    </Link>

                </p>

            </form>

        </div>
    );
}

export default Login;