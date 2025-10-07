"use client";

import { useActionState, useCallback, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { loginDetails } from "@/lib/action";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUserData } from "@/redux/slice/userData";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const dispatch = useDispatch();

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await loginDetails({ email, password });

            if (res?.success) {
                sessionStorage.setItem("user", JSON.stringify(res.user));

                dispatch(setUserData(res.user));

                toast.success("Login successful!");
                router.push("/");
            } else {
                toast.error(res?.message || "Invalid email or password!");
            }
        } catch (err) {
            console.error("Login error:", err);
            toast.error("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    }, [email, password, router, dispatch]);

    return (
        <>
            <h1 className="text-center mb-[40px] text-[40px] font-bold">LOGIN</h1>
            <div className="flex justify-center">
                <form
                    onSubmit={handleSubmit}
                    className="flex justify-center flex-col p-[40px] w-[50%] gap-5 bg-[#f5f5f5] rounded"
                >
                    <input
                        placeholder="Email"
                        className="text-[18px] p-[10px] border border-solid rounded"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        placeholder="Password"
                        className="text-[18px] p-[10px] border border-solid rounded"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button
                        className="p-[10px] bg-blue-500 text-white w-fit rounded disabled:opacity-50"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                    <p className="text-center">
                        Don&apos;t have an account?{" "}
                        <Link className="text-red-700" href="/signUp">
                            Register
                        </Link>
                    </p>
                </form>
            </div>
        </>
    );
}
