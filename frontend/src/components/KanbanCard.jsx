import {useDraggable} from "@dnd-kit/core";
import { MapPin } from "lucide-react";
import { STATUS_COLORS } from "../lib/constants";

const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
    });

    export const CardPreview = ({ application, dragging = false}) => {
        const overdue =
            application.followUpDate && 
            new Date(application.followUpDate) < new Date() &&
            ["Applied", "Interview"].includes(application.status);

            return (
                <div
                    className={`rounded-xl border-l-4 bg-white p-3 shadow-sm ${
                        dragging ? "rotate-2 shadow-lg" : ""
                    }`}
                    style = {{borderLeftColor: STATUS_COLORS[application.status] }}
                    >
                        <p className="font-semibold text-[#333333]">{application.company}</p>
                        <p className="text-sm text-[#333333]/80">{application.role}</p>
                        {application.location && (
                            <p className="mt-1 flex items-center gap-1 text-xs text-[#333333]/60">
                                <MapPin size={12} />
                                {application.location}
                            </p>
                        )}
                        {application.followUpDate && (
                            <p
                            className={`mt-1 text-xs ${
                                overdue ? "font-medium text-red-600" : "text-[#333333]/60"
                            }`}
                            >
                                {overdue ? "Follow-up overdue: " : "Follow up: "}
                                {formatDate(application.followUpDate)}
                                </p>
                        )}
                    </div>
            );
    };

    const KanbanCard = ({ application, onClick }) => {
        const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
            id: application._id,
        });

        return(
            <div 
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            onClick={() => onClick(application)}
            className={`cursor-grab select-none active:cursor-grabbing ${
                isDragging ? "opacity-30" : ""
            }`}
            >
                <CardPreview application={application} />
            </div>
        );
    };

    export default KanbanCard;