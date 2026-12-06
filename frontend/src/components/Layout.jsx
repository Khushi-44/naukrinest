import { NavLink, Outlet } from "react-router-dom";
import { Briefcase, Columns3, LayoutDashboard, ListChecks, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const links = [
    {to: "/", label: "Dashboard", icon: LayoutDashboard, end: true},
    { to: "/board", label:"Board", icon: Columns3},
    { to: "/applications", label: "Applications", icon: ListChecks },
];

const Layout = () => {
    const { authUser, logout } = useAuthStore();

    return (
        <div className="min-h-dvh bg-[#FFFAEB] text-[#333333]">
            <header className="border-b border-[#F5EBD5] bg-white">
                <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                    <div className="flex items-center gap-2">
                        <div className="flex size-8 items-center justify-center rounded-full bg-[#FCD77F] text-[#9A6B00]">
                            <Briefcase size={18} />
                        </div>
                        <span className="text-lg font-bold text-[#9A6B00]">NaukriNest</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="hidden text-sm text-[#333333]/70 sm:block">
                        {authUser?.name}
                        </span>
                        <button
                        onClick ={logout}
                        className="flex items-center gap-1 text-sm text-[#333333]/70 hover:text-[#9A6B00]"
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <nav className="border-b border-[#F5EBD5] bg-[#F5EBD5]/50">
            <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2">
                {links.map(({to, label, icon: Icon, end }) => (
                    <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({isActive}) =>
                        `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                            isActive
                            ? "bg-[#FCD77F] text-[#9A6B00]"
                            : "text-[#333333]/70 hover:bg-[#F5EBD5]"
                        }`
                    }
                    >
                        <Icon size={16} />
                        {label}
                    </NavLink>
                ))}
            </div>
            </nav>

            <main className="mx-auto max-w-6xl p-4">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;