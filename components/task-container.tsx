"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { CalendarDays, CheckCircle2, ListTodo } from "lucide-react"
import { cn } from "@/lib/utils"
import { TaskItem, type Task } from "./task-item"
import { FloatingNav } from "./floating-nav"
import { AddTaskModal } from "./add-task-modal"

const initialTasks: Task[] = [
  {
    id: "1",
    date: "Mar 11, 2026",
    category: "Work",
    title: "Review Q1 product roadmap with design team",
    priority: "high",
    deadline: "2026-03-12",
    completed: false,
    remarks: "Focus on mobile experience improvements and accessibility features.",
  },
  {
    id: "2",
    date: "Mar 11, 2026",
    category: "Personal",
    title: "Schedule annual health checkup appointment",
    priority: "medium",
    deadline: "2026-03-15",
    completed: false,
  },
  {
    id: "3",
    date: "Mar 10, 2026",
    category: "Finance",
    title: "Submit expense reports for February",
    priority: "high",
    deadline: "2026-03-13",
    completed: true,
    remarks: "Include conference travel receipts.",
  },
  {
    id: "4",
    date: "Mar 10, 2026",
    category: "Learning",
    title: "Complete TypeScript advanced patterns course",
    priority: "low",
    deadline: "2026-03-20",
    completed: false,
    remarks: "Module 4: Generics and conditional types.",
  },
  {
    id: "5",
    date: "Mar 9, 2026",
    category: "Health",
    title: "Morning yoga session - 30 minutes",
    priority: "medium",
    deadline: "2026-03-11",
    completed: false,
  },
  {
    id: "6",
    date: "Mar 9, 2026",
    category: "Work",
    title: "Prepare presentation for stakeholder meeting",
    priority: "high",
    deadline: "2026-03-14",
    completed: false,
    remarks: "Key metrics: user engagement, conversion rates, and revenue growth.",
  },
]

export function TaskContainer() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return tasks
    const query = searchQuery.toLowerCase()
    return tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.category.toLowerCase().includes(query) ||
        task.remarks?.toLowerCase().includes(query)
    )
  }, [tasks, searchQuery])

  const completedCount = tasks.filter((t) => t.completed).length
  const totalCount = tasks.length

  const handleToggle = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const handleAddTask = (newTask: Omit<Task, "id" | "completed">) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      completed: false,
    }
    setTasks((prev) => [task, ...prev])
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        className="mx-auto w-full max-w-2xl px-4 py-8 pb-32 sm:px-6 md:py-12"
      >
        {/* Main Glass Card */}
        <div
          className={cn(
            "relative overflow-hidden rounded-[28px] p-6 sm:p-8",
            "bg-white/30 backdrop-blur-[50px]",
            "border border-white/50",
            "shadow-2xl shadow-black/10"
          )}
        >
          {/* Glass highlight effect */}
          <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/50 via-white/20 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

          <div className="relative">
            {/* Header */}
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground/70"
              >
                <CalendarDays className="h-4 w-4" />
                <span>
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance"
              >
                {"Today's Tasks"}
              </motion.h1>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 flex items-center gap-4"
              >
                <div className="flex items-center gap-2 rounded-full bg-white/40 px-3 py-1.5 backdrop-blur-lg">
                  <ListTodo className="h-4 w-4 text-muted-foreground/70" />
                  <span className="text-sm font-medium text-foreground/80">
                    {totalCount} tasks
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 backdrop-blur-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-700">
                    {completedCount} done
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Task List */}
            <div className="space-y-3">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task, index) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggle}
                    index={index}
                  />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-12 text-center"
                >
                  <p className="text-sm text-muted-foreground/70">
                    {searchQuery ? "No tasks match your search" : "No tasks yet. Add one!"}
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Navigation */}
      <FloatingNav
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddTask={() => setIsModalOpen(true)}
      />

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTask}
      />
    </>
  )
}
