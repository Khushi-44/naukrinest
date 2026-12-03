import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

export const useApplicationStore = create((set, get) => ({
    applications: [],
    total: 0,
    isLoading: false,
    isSaving: false,

    fetchApplications: async (params = {}) =>{
        set({ isLoading: true });
        try {
            const res = await axiosInstance.get("/applications", {
                params: { limit: 100, ...params },
            });
            set({ applications: res.data.applications, total: res.data.total });
        }
        catch(error) {
            toast.error(error.response?.data?.message || error.message);
        }
        finally {
            set({ isLoading: false });
        }
    },

    createApplication: async (data) => {
        set({ isSaving: true });
        try{
            await axiosInstance.post("/applications", data);
            toast.success("Application added");
            await get().fetchApplications();
            return true;
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message );
            return false;
        }
        finally{
            set({ isSaving: false });
        }
    },
}));