"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext, DragEndEvent, DragOverlay, DragStartEvent,
  MouseSensor, TouchSensor, useSensor, useSensors, closestCenter,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { Plus, Filter, List, LayoutGrid, Search, Sparkles, Loader2 } from "lucide-react";
import { TaskCard } from "@/components/tasks/task-card";
import { CreateTaskModal } from "@/components/tasks/create-task-modal";
import { TaskFilters } from "@/components/tasks/task-filters";
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from "@/hooks/use-tasks";
import type { Task, Priority, TaskStatus } from "@/types";

type ViewMode = "list" | "board";

const STATUS_COLUMNS: { status: TaskStatus; label: string; color: string; dot: string }[] = [
  { status: "todo", label: "To Do", color: "border-slate-500/30 bg-slate-500/5", dot: "bg-slate-400" },
  { status: "in_progress", label: "In Progress", color: "border-violet-500/30 bg-violet-500/5", dot: "bg-violet-400" },
  { status: "completed", label: "Completed", color: "border-emerald-500/30 bg-emerald-500/5", dot: "bg-emerald-400" },
];

export default function TasksPage() {
  const { data: tasks = [], isLoading } = useTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [filterStatus, setFilterStatus] = useState<TaskStatus | "all">("all");
  const [filterPriority, setFilterPriority] = useState<Priority | "all">("all");
  // local order for drag-and-drop (mirrors server order)
  const [localOrder, setLocalOrder] = useState<string[]>([]);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } })
  );

  // merge local order with server data
  const orderedTasks = localOrder.length > 0
    ? [...tasks].sort((a, b) => {
        const ai = localOrder.indexOf(a.id);
        const bi = localOrder.indexOf(b.id);
        if (ai === -1) return 1;
        if (bi === -1) return -1;
        return ai - bi;
      })
    : tasks;

  const filteredTasks = orderedTasks.filter((task) => {
    const matchesSearch = !searchQuery || task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || task.status === filterStatus;
    const matchesPriority = filterPriority === "all" || task.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const ids = filteredTasks.map((t) => t.id);
      const oldIndex = ids.indexOf(String(active.id));
      const newIndex = ids.indexOf(String(over.id));
      setLocalOrder(arrayMove(ids, oldIndex, newIndex));
    }
    setActiveTask(null);
  };

  const handleToggleComplete = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    updateTask.mutate({
      id: taskId,
      status: task.status === "completed" ? "todo" : "completed",
      completed_at: task.status === "completed" ? null : new Date().toISOString(),
    });
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask.mutate(taskId);
  };

  const handleAddTask = (task: Omit<Task, "id" | "user_id" | "created_at" | "updated_at">) => {
    createTask.mutate({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      due_date: task.due_date,
      order_index: tasks.length,
    });
    setShowCreateModal(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto space-y-5">
      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">My Tasks</h1>
          <p className="text-white/40 text-sm mt-0.5">
            {isLoading ? "Loading..." : `${filteredTasks.filter(t => t.status !== "completed").length} active · ${filteredTasks.filter(t => t.status === "completed").length} completed`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View toggle */}
          <div className="glass rounded-xl p-1 flex">
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-violet-500/20 text-violet-300" : "text-white/40 hover:text-white/60"}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("board")}
              className={`p-2 rounded-lg transition-all ${viewMode === "board" ? "bg-violet-500/20 text-violet-300" : "text-white/40 hover:text-white/60"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-2 glass rounded-xl text-sm transition-all ${showFilters ? "text-violet-300 border-violet-500/30" : "text-white/50 hover:text-white/70"}`}
          >
            <Filter className="w-4 h-4" />
            Filter
          </button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium rounded-xl hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-500/20"
          >
            <Plus className="w-4 h-4" />
            New Task
          </motion.button>
        </div>
      </motion.div>

      {/* Search & filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-white/25 focus:outline-none focus:border-violet-500/40 transition-all text-sm"
          />
        </div>

        <AnimatePresence>
          {showFilters && (
            <TaskFilters
              filterStatus={filterStatus}
              filterPriority={filterPriority}
              onStatusChange={setFilterStatus}
              onPriorityChange={setFilterPriority}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Loading state */}
      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass rounded-xl h-16 animate-pulse" />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {viewMode === "list" ? (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
                <SortableContext items={filteredTasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-2">
                    {filteredTasks.length === 0 ? (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                        <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mx-auto mb-4">
                          <Sparkles className="w-8 h-8 text-violet-400" />
                        </div>
                        <h3 className="text-white font-medium mb-2">No tasks found</h3>
                        <p className="text-white/40 text-sm mb-6">
                          {searchQuery ? `No tasks match "${searchQuery}"` : "You're all caught up! Create a new task to get started."}
                        </p>
                        <button
                          onClick={() => setShowCreateModal(true)}
                          className="px-4 py-2 bg-violet-500/20 border border-violet-500/30 text-violet-300 rounded-xl text-sm hover:bg-violet-500/30 transition-all"
                        >
                          Create your first task
                        </button>
                      </motion.div>
                    ) : (
                      filteredTasks.map((task, i) => (
                        <motion.div key={task.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                          <TaskCard task={task} sortable onToggleComplete={handleToggleComplete} onDelete={handleDeleteTask} />
                        </motion.div>
                      ))
                    )}
                  </div>
                </SortableContext>

                <DragOverlay>
                  {activeTask && (
                    <div className="opacity-80 rotate-1 scale-105">
                      <TaskCard task={activeTask} />
                    </div>
                  )}
                </DragOverlay>
              </DndContext>
            </motion.div>
          ) : (
            <motion.div key="board" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {STATUS_COLUMNS.map((col) => {
                const colTasks = filteredTasks.filter((t) => t.status === col.status);
                return (
                  <div key={col.status} className={`glass rounded-2xl p-4 border ${col.color}`}>
                    <div className="flex items-center gap-2 mb-4">
                      <div className={`w-2 h-2 rounded-full ${col.dot}`} />
                      <h3 className="text-white font-medium text-sm">{col.label}</h3>
                      <span className="text-white/30 text-xs ml-auto">{colTasks.length}</span>
                    </div>
                    <div className="space-y-2">
                      {colTasks.map((task) => (
                        <TaskCard key={task.id} task={task} onToggleComplete={handleToggleComplete} onDelete={handleDeleteTask} compact />
                      ))}
                      <button
                        onClick={() => setShowCreateModal(true)}
                        className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-white/10 text-white/30 hover:text-white/50 hover:border-white/20 transition-all text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Add task
                      </button>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <AnimatePresence>
        {showCreateModal && (
          <CreateTaskModal onClose={() => setShowCreateModal(false)} onSave={handleAddTask} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
