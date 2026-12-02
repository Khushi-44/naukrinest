import { useAuthStore } from "../store/useAuthStore";

const DashboardPage = () => {
    const { authUser, logout } = useAuthStore();

    return(
        <div className="p-8 text-[#333333]">
            <p className="text-xl font-semibold">Hello {authUser?.name}</p>
            <button
            onClick = {logout}
            className="mt-4 rounded-lg bg-[#9A6B00] px-4 py-2 text-white"
            >
                Logout
            </button>
        </div>
    );

    
};

export default DashboardPage;