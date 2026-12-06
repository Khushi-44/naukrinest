import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

export const useApplicationStore = create((set, get) => ({
    applications: [],
    total: 0,
    totalPages: 1,
    lastParams: {},
    isLoading: false,
    isSaving: false,

    fetchApplications: async (params = {}) =>{
        set({ isLoading: true, lastParams: params });
        try {
            const res = await axiosInstance.get("/applications", {
                params: { limit: 100, ...params },
            });
            set({ 
                applications: res.data.applications, 
                total: res.data.total,
                totalPages: res.data.totalPages,
            });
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
            await get().fetchApplications(get().lastParams);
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

    updateApplication: async (id, data) => {
        set({ isSaving: true });
        try{
            const res = await axiosInstance.put(`/applications/${id}`, data);
            set({
                applications: get().applications.map((app) =>
                app._id === id ? res.data : app
            ),
            });
            toast.success("Application updated");
            return true;
        }
        catch(error) {
            toast.error(error.response?.data?.message || error.message );
            return false;
        }
        finally{
            set({ isSaving: false });
        }
    },

    deleteApplication: async(id) => {
        try{
            await axiosInstance.delete(`/applications/${id}`);
            toast.success("Application deleted");
            await get().fetchApplications(get().lastParams)
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message );
        }
    },

    moveApplication: async (id, status) => {
        const previous = get().applications;

        set({ applications: previous.map((app) => 
        app._id === id ? { ...app, status } : app 
    ),
});

try{
    await axiosInstance.put(`/applications/${id}`, {status});
}
catch(error) {
    set({applications: previous});
    toast.error(error.response?.data?.message || error.message);
}
},  
}));