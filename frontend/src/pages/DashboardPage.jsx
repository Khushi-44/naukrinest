import {useEffect} from "react";
import {Link} from "react-router-dom";
import { AlertCircle, Loader2 } from "lucide-react";
import{
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { useAuthStore } from "../store/useAuthStore";
import { useStatsStore } from "../store/useStatsStore";
import { STATUSES, STATUS_COLORS } from "../lib/constants";

const buildWeeks = (weekly) => {
    const counts = {};
    weekly.forEach((w) => {
        counts[w.week] = w.count;
    });

    const now = new Date();
    const mondayOffset = (now.getUTCDay() + 6) % 7;
    const monday = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - mondayOffset)
    );

    const weeks =[];
    for(let i=7;i>=0;i--){
        const d = new Date(monday);
        d.setUTCDate(monday.getUTCDate()-i*7);
        weeks.push({
            label: d.toLocaleDateString("en-IN",{
                day: "numeric",
                month: "short",
                timeZone: "UTC",
            }),
            count: counts[d.toISOString().slice(0,10)] || 0,
        });
    }
    return weeks;
};

const DashboardPage = () => {
    const { authUser } = useAuthStore();
    const { stats, isLoading, fetchStats} = useStatsStore();
    
    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    if(isLoading && !stats){
        return (
            <div className="flex justify-center py-16">
                <Loader2 className="size-8 animate-spin text-[#9A6B00]" />
            </div>
        );
    }

    if(!stats) return null;

    const pieData = STATUSES.map((s) => ({
        name: s,
        value: stats.byStatus[s],
    })).filter((d) => d.value >0);

    const weeks = buildWeeks(stats.weekly);

    return (
        <div>
            <h1 className="text-2xl font-bold text-[#333333]">
                Hello, {authUser?.name}
            </h1>
            <p className="mt-1 text-sm text-[#333333]/70">
             Here is how your job search is going.
            </p>

            {stats.overdueFollowUps > 0 && (
                <Link 
                to="/applications"
                className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 hover:bg-red-100"
                >
                    <AlertCircle size={18} />
                    {stats.overdueFollowUps} follow-up
                    {stats.overdueFollowUps > 1 ? "s are" : " is"} overdue. Check your applications.
                </Link>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                <div className="rounded-2xl bg-[#9A6B00] p-4 text-white shadow-sm">
                    <p className="text-sm opacity-80">Total</p>
                    <p className="mt-1 text-3xl font-bold">{stats.total}</p>
                </div>
                {STATUSES.map((s) => (
                    <div key={s} className="rounded-2xl bg-white p-4 shadow-sm">
                        <div className="flex items-center gap-2 text-sm text-[#333333]/70">
                        <span
                        className="size-2.5 rounded-full"
                        style={{backgroundColor: STATUS_COLORS[s] }}
                        />
                        {s}
                        </div>
                        <p className="mt-1 text-3xl font-bold text-[#333333]">
                            {stats.byStatus[s]}
                        </p>
                        </div>
                ))}
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <h2 className="mb-2 font-semibold text-[#333333]">By status</h2>
                    {pieData.length === 0 ? (
                        <p className="py-16 text-center text-sm text-[#333333]/60">
                            Add an application to see this chart.
                        </p>
                        ) : (
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                        data={pieData}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={55}
                                        outerRadius={90}
                                        paddingAngle={2}
                                        >
                                            {pieData.map((d) => (
                                                <Cell key={d.name} fill={STATUS_COLORS[d.name]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                </div>
                        )}
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <h2 className="mb-2 font-semibold text-[#333333]">
                        Applications per week
                    </h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeks}>
                                <CartesianGrid strokeDasharray="3 3" vertical ={false} />
                                <XAxis dataKey="label" tick={{fontSize: 12}} />
                                <YAxis allowDecimals={false} tick={{fontSize: 12}} />
                                <Tooltip />
                                <Bar dataKey="count" fill="#9A6B00" radius={[6,6,0,0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
        

    
};

export default DashboardPage;