import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

export const useStatsStore = create ((set) => ({
    stats: null,
    isLloading: false,

    fetchStats: async () => {
        set({ isLoading: true});
        try {
            const res = await axiosInstance.get("/applications/stats");
            set({stats: res.data});
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
        finally{
            set({isLoading:false});
        }
    },
}));