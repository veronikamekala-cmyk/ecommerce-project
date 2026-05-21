import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSignup = (e) => {

        e.preventDefault();

        if (!name || !email || !password) {
            toast.error("Please fill all fields");
            return;
        }

        toast.success("Account Created Successfully");

        navigate("/login");
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-700 text-white px-4">

            <form
                onSubmit={handleSignup}
                className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl w-full max-w-md shadow-2xl"
            >

                <h1 className="text-5xl font-extrabold mb-8 text-center">
                    Sign Up
                </h1>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-4 rounded-xl mb-4 text-black outline-none"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-4 rounded-xl mb-4 text-black outline-none"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-4 rounded-xl mb-6 text-black outline-none"
                />

                <button
                    type="submit"
                    className="w-full bg-cyan-400 text-black py-4 rounded-xl font-bold text-lg hover:bg-cyan-300 transition duration-300"
                >
                    Create Account
                </button>

                <p className="text-center mt-6 text-gray-200">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-cyan-300 font-bold hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </form>

        </div>
    );
}

export default Signup;