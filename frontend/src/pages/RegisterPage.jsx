import { useState } from "react";
import {Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Briefcase, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const RegisterPage =() =>{
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const { register, isRegistering} = useAuthStore();

    const validateForm = () => {
        if(!formData.name.trim()) 
            return toast.error("Name is required");
        
       if(!formData.email.trim())
        return toast.error("Email is required");

       if(!/\S+@\S+\.\S+/.test(formData.email))
        return toast.error("Invalid email format");

       if(!formData.password)
        return toast.error("Password is required");

       if(formData.password.length<6)
        return toast.error("Password must be at least 6 characters");
      
       return true;
};

const handleSubmit = (e) => {
    e.preventDefault();
    if(validateForm() ===true) register(formData);
};

return(
    <div className="flex min-h-dvh items-center justify-center bg-[#FFFAEB] p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
            <div className="mb-8 text-center">
                <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-[#FCD77F] text-[#9A6B00]">
                    <Briefcase size={26} />
                </div>
                <h1 className="text-3xl font-bold text-[#9A6B00]">NaukriNest</h1>
                <p className="mt-1 text-sm text-[#333333]/70">A Nest for Every Career</p>
            </div>

            <form onSubmit = {handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-[#333333]">
                        Full Name
                    </label>
                    <input
                    type="text"
                    className="w-full rounded-lg border-2 border-[#F5EBD5] bg-white px-4 py-2 text-[#333333] outline-none focus:border-[#9A6B00]"
                    placeholder="Your name"
                    value= {formData.name}
                    onChange = {(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-[#333333]">
                        Email
                    </label>
                    <input
                    type="email"
                    className="w-full rounded-lg border-2 border-[#F5EBD5] bg-white px-4 py-2 text-[#333333] outline-none focus:border-[#9A6B00]"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email:e.target.value })}
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-[#333333]">
                        Password
                    </label>
                    <div className="relative">
                        <input
                        type={showPassword ? "text" : "password"}
                        className="w-full rounded-lg border-2 border-[#F5EBD5] bg-white px-4 py-2 pr-10 text-[#333333] outline-none focus:border-[#9A6B00]"
                        placeholder="At least 6 characters"
                        value={formData.password}
                        onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                        }
                        />
                        <button
                        type="button"
                        className="absolute inset-y-0 right-3 text-[#333333]/60"
                        onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <button
                type="submit"
                disabled={isRegistering}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#9A6B00] py-2.5 font-semibold text-white hover:bg-[#7d5700] disabled:opacity-60"
                >
                    {isRegistering ? (
                        <>
                        <Loader2 className="size-5 animate-spin" />
                        Creating account...
                        </>
                    ) : (
                        "Create account"
                    )}
                        
                    
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#333333]/70">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-[#9A6B00] hover:underline">
            Login
            </Link>
            </p>
        </div>
    </div>
);
};

export default RegisterPage;