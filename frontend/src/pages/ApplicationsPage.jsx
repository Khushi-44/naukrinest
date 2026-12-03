import { useEffect, useState } from "react";
import { Loader2, Plus } from "lucide-react";
import { useApplicationStore } from "../store/useApplicationStore";
import ApplicationForm from "../components/ApplicationForm";
import {STATUS_STYLES} from "../lib/constants";

const formatDate = (date) =>
    date 
      ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
      : "-";

const ApplicationsPage = () => {
    const [showForm, setShowForm] = useState(false);
    const {applications, total, isLoading, fetchApplications } = useApplicationStore();

    useEffect(() => {
        fetchApplications();
    }, [fetchApplications]);

    return(
        <div>
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#333333]">Applications</h1>
                    <p className="text-sm text-[#333333]/70">{total} total</p>
                </div>
                <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 rounded-lg bg-[#9A6B00] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7d5700]"
                >
                    <Plus size={16} />
                    Add application
                </button>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-16">
                    <Loader2 className="size-8 animate-spin text-[#9A6B00]" />
                    </div>
            ) : applications.length === 0 ? (
                <div className="rounded-2xl bg-white p-10 text-center text-[#333333]/70 shadow-sm">
                    No applications yet. Add your first one.
                    </div>
            ) : (
                <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
                    <table className="w-full min-w-[640px] text-left text-sm">
                        <thead className="bg-[#F5EBD5]/60 text-[#333333]/70">
                        <tr>
                            <th className="px-4 py-3 font-medium">Company</th>
                            <th className="px-4 py-3 font-medium">Role</th>
                            <th className="px-4 py-3 font-medium">Location</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium">Applied</th>
                        </tr>
                        </thead>
                        <tbody>
                            {applications.map((app) => (
                                <tr key={app._id} className="border-t border-[#F5EBD5]">
                                    <td className="px-4 py-3 font-medium text-[#333333]">
                                        {app.company}
                                    </td>
                                    <td className="px-4 py-3">{app.role}</td>
                                    <td className="px-4 py-3">{app.location || "-"}</td>
                                    <td className="px-4 py-3">
                                        <span
                                        className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[app.status]}`}
                                        >
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{formatDate(app.appliedDate)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
            )}

            {showForm && <ApplicationForm onClose={() => setShowForm(false)} />}
        </div>
    );
};

export default ApplicationsPage;