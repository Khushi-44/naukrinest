import { useDroppable } from "@dnd-kit/core";
import { STATUS_COLORS } from "../lib/constants";
import KanbanCard from "./KanbanCard";

const KanbanColumn = ({ status, applications, onCardClick }) => {
    const {setNodeRef, isOver} = useDroppable({id: status});

    return(
        <div
            ref={setNodeRef}
            className={`flex min-h-[260px] w-72 shrink-0 flex-col rounded-2xl p-3 lg:w-auto ${
                isOver ? "bg-[#FCD77F]/40 ring-2 ring-[#9A6B00]" : "bg-[#F5EBD5]/60"
            }`}
            >
                <div className="mb-3 flex items-center gap-2">
                    <span
                        className="size-2.5 rounded-full"
                        style={{backgroundColor: STATUS_COLORS[status] }}
                        />
                        <h2 className="text-sm font-semibold text-[#333333]">{status}</h2>
                        <span className="ml-auto rounded-full bg-white px-2 text-xs text-[#333333]/70">
                        {applications.length}
                        </span>
                </div>

                <div className="flex flex-col gap-2">
                    {applications.map((app) => (
                        <KanbanCard key={app._id} application={app} onClick={onCardClick} />
                    ))}
                    {applications.length === 0 && (
                        <p className="py-6 text-center text-xs text-[#333333]/50">Drop here</p>
                    )}
                </div>
            </div>
    );
};

export default KanbanColumn;