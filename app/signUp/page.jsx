"use client";

import { useCallback, useState } from "react";
import { signupDetails } from "@/lib/action";
import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function SignUp() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [formErrors, setFormErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        validateField(name, value);
    }, [validateField])

    const validateField = useCallback((name, value) => {
        let errors = { ...formErrors };

        if (name === "password") {
            errors.password =
                value.length < 8 ? "Password must be at least 8 characters" : "";
        }

        if (name === "confirmPassword") {
            errors.confirmPassword =
                value !== formData.password ? "Passwords do not match" : "";
        }

        setFormErrors(errors);
    }, [formData.password, formErrors]);

    const validateForm = useCallback(() => {
        const errors = {};
        if (formData.password.length < 8) {
            errors.password = "Password must be at least 8 characters";
        }
        if (formData.confirmPassword !== formData.password) {
            errors.confirmPassword = "Passwords do not match";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    }, [formData]);

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error("Please fix validation errors before submitting.");
            return;
        }

        setLoading(true);
        try {
            const result = await signupDetails(formData);

            if (result?.success) {
                toast.success("Registration successful!");
                router.push("/login");
            } else {
                toast.error(result?.message || "Registration failed");
            }
        } catch (error) {
            console.error("Signup error:", error);
            toast.error("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    }, [formData, validateForm, router]);

    return (
        <>
            <h1 className="text-center mb-[40px] text-[40px] font-bold">Register</h1>
            <div className="flex justify-center">
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col p-[40px] w-[50%] gap-5 bg-[#f5f5f5] rounded"
                >
                    <input
                        placeholder="Name"
                        className="text-[18px] p-[10px] border rounded"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        placeholder="Email"
                        className="text-[18px] p-[10px] border rounded"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        placeholder="Password"
                        className="text-[18px] p-[10px] border rounded"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    {formErrors.password && (
                        <p className="text-red-500 text-sm">{formErrors.password}</p>
                    )}

                    <input
                        placeholder="Confirm Password"
                        className="text-[18px] p-[10px] border rounded"
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                    {formErrors.confirmPassword && (
                        <p className="text-red-500 text-sm">{formErrors.confirmPassword}</p>
                    )}

                    <button
                        className="p-[10px] bg-blue-500 text-white w-fit rounded disabled:opacity-50"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>

                    <p className="text-center">
                        Already have an account?{" "}
                        <Link className="text-red-700" href="/login">
                            Sign In
                        </Link>
                    </p>
                </form>
            </div>
        </>
    );
}
