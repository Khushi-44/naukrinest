import { useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useApplicationStore } from "../store/useApplicationStore";
import ApplicationForm from "../components/ApplicationForm";
import {STATUSES, STATUS_STYLES} from "../lib/constants";

const LIMIT =10;

const SORT_OPTIONS = [
    { value: "newest", label: "Recently updated"},
    { value: "oldest", label: "Oldest first"},
    { value: "company", label: "Company A-Z"},
    { value: "appliedDate", label: "Applied date"},
];

const filterClass= "rounded-lg border-2 border-[#F5EBD5] bg-white px-3 py-2 text-sm text-[#333333] outline-none focus:border-[#9A6B00]";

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
    const [editing, setEditing] = useState(null);

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [status, setStatus] = useState("");
    const [sort, setSort] = useState("newest");
    const [page, setPage] = useState(1);

    const {
        applications, 
        total, 
        totalPages,
        isLoading, 
        fetchApplications,
        updateApplication,
        deleteApplication,
    } = useApplicationStore();

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);
        return() => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        fetchApplications({
            search: debouncedSearch,
            status,
            sort,
            page,
            limit: LIMIT,
        });
    }, [debouncedSearch, status, sort, page, fetchApplications]);

    useEffect(()=> {
        if(totalPages > 0 && page > totalPages) setPage(totalPages);
    }, [page, totalPages]);

    const hasFilters = Boolean(debouncedSearch || status);

    const clearFilters = () => {
        setSearch("");
        setDebouncedSearch("");
        setStatus("");
        setPage(1);
    };

    const openAdd = () => {
        setEditing(null);
        setShowForm(true);
    };

    const openEdit = (app) => {
        setEditing(app);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditing(null);
    };

    const handleDelete = (app) => {
        if(window.confirm(`Delete ${app.company} - ${app.role}?`)) {
            deleteApplication(app._id);
        }
    };

    return(
        <div>
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#333333]">Applications</h1>
                    <p className="text-sm text-[#333333]/70">{total} total</p>
                </div>
                <button
                onClick={openAdd}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#9A6B00] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7d5700]"
                >
                    <Plus size={16} />
                    <span className="hidden sm:inline">Add application</span>
                    <span className="sm:hidden">Add</span>
                    
                </button>
            </div>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <input
                type="text"
                placeholder="Search company, role or location"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${filterClass} flex-1`}
                />
                <select
                value={status}
                onChange={(e) => {
                    setStatus(e.target.value);
                    setPage(1);
                }}
                className={filterClass}
                >
                    <option value="">All statuses</option>
                    {STATUSES.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
                <select
                value={sort}
                onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                }}
                className={filterClass}
                >
                    {SORT_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
            </div>

            {isLoading && applications.length === 0 ? (
                <div className="flex justify-center py-16">
                    <Loader2 className="size-8 animate-spin text-[#9A6B00]" />
                    </div>
            ) : applications.length === 0 ? (
                <div className="rounded-2xl bg-white p-10 text-center text-[#333333]/70 shadow-sm">
                    {hasFilters ? (
                        <>
                    No applications match your filters.{" "}
                    <button
                    onClick={clearFilters}
                    className="font-semibold text-[#9A6B00] hover:underline"
                    >
                        Clear filters
                    </button>
                    </>
                    ) : (
                        "No applications yet. Add your first one."
                    )}
                    </div>
            ) : (
                <div 
                    className={`overflow-x-auto rounded-2xl bg-white shadow-sm ${
                        isLoading ? "opacity-60" : ""
                    } `}
                    >
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="bg-[#F5EBD5]/60 text-[#333333]/70">
                        <tr>
                            <th className="px-4 py-3 font-medium">Company</th>
                            <th className="px-4 py-3 font-medium">Role</th>
                            <th className="px-4 py-3 font-medium">Location</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium">Applied</th>
                            <th className="px-4 py-3 font-medium text-right">Actions</th>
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
                                        <select
                                        value={app.status}
                                        onChange={(e) =>
                                            updateApplication(app._id, { status: e.target.value })
                                        }
                                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium outline-none ${STATUS_STYLES[app.status]}`}
                                        >
                                            {STATUSES.map((s) => (
                                                <option key={s} value={s}>
                                                    {s}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="px-4 py-3">{formatDate(app.appliedDate)}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-2">
                                            <button
                                            onClick={() => openEdit(app)}
                                            className="rounded-lg p-2 text-[#333333]/60 hover:bg-[#F5EBD5] hover:text-[#9A6B00]"
                                            >
                                                <Pencil size={16} />
                                            </button>
                                            <button
                                            onClick={() => handleDelete(app)}
                                            className="rounded-lg p-2 text-[#333333]/60 hover:bg-red-50 hover:text-red-600"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
            )}
            {totalPages>1 && (
                <div className="mt-4 flex items-center justify-center gap-3 text-sm">
                    <button
                    onClick={() =>setPage(page-1)}
                    disabled = {page<=1}
                    className="rounded-lg bg-white px-4 py-2 font-medium text-[#9A6B00] shadow-sm hover:bg-[#F5EBD5] disabled:opacity-40"
                    >
                        Previous
                    </button>
                    <span className="text-[#333333]/70">
                        Page {page} of {totalPages}
                    </span>
                    <button
                    onClick={() => setPage(page+1)}
                    disabled={page >= totalPages}
                    className="rounded-lg bg-white px-4 py-2 font-medium text-[#9A6B00] shadow-sm hover:bg-[#F5EBD5] disabled:opacity-40"
                    >
                        Next
                    </button>
                    </div>
            )}

            {showForm && <ApplicationForm application={editing} onClose={closeForm} />}
        </div>
    );
};

export default ApplicationsPage;