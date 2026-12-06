import { useEffect, useState } from "react";
import {
    DndContext,
    DragOverlay,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import {Loader2, Plus} from "lucide-react";
import {useApplicationStore} from "../store/useApplicationStore";
import {STATUSES} from "../lib/constants";
import KanbanColumn from "../components/KanbanColumn";
import { CardPreview } from "../components/KanbanCard";
import ApplicationForm from "../components/ApplicationForm";

const BoardPage = () => {
    const [activeApp, setActiveApp] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const {applications, isLoading, fetchApplications, moveApplication} = useApplicationStore();

    const sensors = useSensors(
        useSensor(MouseSensor, {activationConstraint: {distance: 8 } }),
        useSensor(TouchSensor, {activationConstraint: {delay:250, tolerance: 5} })
    );

    useEffect(() => {
        fetchApplications();
    }, [fetchApplications]);

    const handleDragStart = (event) => {
        setActiveApp(applications.find((a) => a._id === event.active.id) || null);
    };

    const handleDragEnd = (event) => {
        const {active, over} = event;
        setActiveApp(null);
        if(!over) return;

        const app = applications.find((a) => a._id === active.id);
        if(app && app.status !== over.id) {
            moveApplication(app._id, over.id);
        }
    };

    const  openAdd = () => {
        setEditing(null);
        setShowForm(true);
    };

    const openEdit =(app) => {
        setEditing(app);
        setShowForm(true);
    };

    const closeForm =() => {
        setShowForm(false);
        setEditing(null);
    };

    return(
        <div>
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#333333]">Board</h1>
                    <p className="text-sm text-[#333333]/70">
                    Drag a card to change its status
                    </p>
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

            {isLoading && applications.length === 0 ? (
                <div className="flex justify-center py-16">
                    <Loader2 className="size-8 animate-spin text-[#9A6B00]" />
                    </div> 
                    ) : (
                        <DndContext
                        sensors={sensors}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        onDragCancel={() => setActiveApp(null)}
                        >
                            <div 
                                className={`flex gap-3 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible ${
                                    isLoading ? "opacity-60" : ""
                                }`}
                                >
                                    {STATUSES.map((status) => (
                                        <KanbanColumn
                                            key={status}
                                            status={status}
                                            applications={applications.filter((a) => a.status === status)}
                                            onCardClick={openEdit}
                                            />
                                    ))}
                                </div>

                                <DragOverlay>
                                    {activeApp ? <CardPreview application={activeApp} dragging /> : null}
                                </DragOverlay>
                        </DndContext>
                    )}

                    {showForm && <ApplicationForm application={editing} onClose={closeForm} /> }
        </div>
    );
};

export default BoardPage;