import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2, X } from "lucide-react";
import { useApplicationStore } from "../store/useApplicationStore";
import { STATUSES } from "../lib/constants";

const inputClass = "w-full rounded-lg border-2 border-[#F5EBD5] bg-white px-3 py-2 text-sm text-[#333333] outline-none focus:border-[#9A6B00]";
const labelClass = "mb-1 block text-sm font-medium text-[#333333]";

const emptyForm = {
    company: "",
    role: "",
    location: "",
    status: "Wishlist",
    appliedDate: "",
    followUpDate: "",
    jobLink: "",
    salary: "",
    notes: "",
};

const toInputDate = (date) => (date ? new Date(date).toISOString().slice(0,10) : "");


const ApplicationForm = ({ onClose, application }) => {
    const isEdit = Boolean(application);

    const [formData, setFormData] = useState(
        isEdit
        ? {
            company: application.company || "",
            role: application.role || "",
            location: application.location || "",
            status: application.status || "Wishlist",
            appliedDate: toInputDate(application.appliedDate),
            followUpDate: toInputDate(application.followUpDate),
            jobLink: application.jobLink || "",
            salary: application.salary || "",
            notes: application.notes || "",
        }
        : emptyForm
    );
    const {createApplication, updateApplication, isSaving} = useApplicationStore();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name] : e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!formData.company.trim() || !formData.role.trim()) {
            return toast.error("Company and role are required");
        }

        if(isEdit) {
            const done = await updateApplication(application._id, formData);
            if(done) onClose();
            return;
        }

        const data= {};
        Object.entries(formData).forEach(([key, value]) => {
            if(value !== "") data[key] = value;
        });

        const success = await createApplication(data);
        if(success) onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        onClick={onClose}
        >
            <div 
            className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick = {(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#333333]">
                        {isEdit ? "Edit application" : "Add application"}
                    </h2>
                    <button
                    onClick={onClose}
                    className="text-[#333333]/60 hover:text-[#333333]">
                        <X size={20} />
                    </button>
                </div>

                <form 
                onSubmit={handleSubmit}
                className="space-y-4"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Company *</label>
                            <input
                            name="company"
                            className={inputClass}
                            placeholder="Google"
                            value={formData.company}
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Role *</label>
                            <input
                            name="role"
                            className={inputClass}
                            placeholder="SDE Intern"
                            value={formData.role}
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Location</label>
                            <input
                            name="location"
                            className={inputClass}
                            placeholder="Bengaluru"
                            value={formData.location}
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Status</label>
                            <select
                            name="status"
                            className={inputClass}
                            value={formData.status}
                            onChange={handleChange}
                            >
                                {STATUSES.map((status) =>(
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>Applied date</label>
                            <input
                            type="date"
                            name="appliedDate"
                            className={inputClass}
                            value={formData.appliedDate}
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Follow-up date</label>
                            <input
                            type="date"
                            name="followUpDate"
                            className={inputClass}
                            value={formData.followUpDate}
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Salary</label>
                            <input
                            name="salary"
                            className={inputClass}
                            placeholder="6-8 LPA"
                            value={formData.salary}
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Job link</label>
                            <input
                            name="jobLink"
                            className={inputClass}
                            placeholder="https://..."
                            value={formData.jobLink}
                            onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Notes</label>
                        <textarea
                        name="notes"
                        rows={3}
                        className={inputClass}
                        placeholder="Referral from Rahul, round 1 on Monday..."
                        value={formData.notes}
                        onChange={handleChange}
                        />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-4 py-2 text-sm font-medium text-[#333333]/70 hover:bg-[#F5EBD5]"
                        >
                            Cancel
                        </button>
                        <button
                        type="submit"
                        disabled={isSaving}
                        className="flex items-center gap-2 rounded-lg bg-[#9A6B00] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7d5700] disabled:opacity-60"
                        >
                            {isSaving && <Loader2 className="size-4 animate-spin" />}
                            Save
                        </button>
                    </div>
                   
                </form>
            </div>
        </div>
    );
};

export default ApplicationForm;