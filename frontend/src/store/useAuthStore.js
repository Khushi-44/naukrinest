import { create} from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

export const useAuthStore = create((set) => ({
    authUser: null,
    isCheckingAuth: true,
    isRegistering: false,
    isLoggingIn: false,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/auth/me");
            set({ authUser: res.data});
        }
        catch (error) {
            set({ authUser: null });
        }
        finally {
            set({ isCheckingAuth: false });
        }
    },

    register: async(data) => {
        set({ isRegistering: true});
        try{
            const res = await axiosInstance.post("/auth/register", data);
            set({ authUser: res.data});
            toast.success("Account created successfully");
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
        finally {
            set({ isRegistering: false });
        }
    },

    login: async(data) => {
        set({isLoggingIn: true});
        try{
            const res= await axiosInstance.post("/auth/login", data);
            set({ authUser: res.data});
            toast.success("Logged in successfully");
        }
        catch(error) {
            toast.error(error.response?.data?.message || error.message);
        }
        finally{
            set({isLoggingIn: false});
        }
    },

    logout: async () =>{
        try{
            await axiosInstance.post("/auth/logout");
            set({ authUser: null});
            toast.success("Logged out successfully");
        }
        catch(error) {
            toast.error(error.response?.data?.message || error.message);
        }
    },
}));