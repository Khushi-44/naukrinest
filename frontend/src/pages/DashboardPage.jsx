import { useAuthStore } from "../store/useAuthStore";

const DashboardPage = () => {
    const { authUser } = useAuthStore();

    return (
        <div>
            <h1 className="text-2xl font-bold text-[#333333]">
                Hello, {authUser?.name}
            </h1>
            <p className="mt-1 text-sm text-[#333333]/70">
             Your dashboard stats will appear here.
            </p>
        </div>
    );
        

    
};

export default DashboardPage;