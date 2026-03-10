"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Calendar, Tag, AlertCircle, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Task } from "./task-item"

interface AddTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (task: Omit<Task, "id" | "completed">) => void
}

const categories = ["Work", "Personal", "Health", "Finance", "Learning"]
const priorities: Array<"high" | "medium" | "low"> = ["high", "medium", "low"]

export function AddTaskModal({ isOpen, onClose, onAdd }: AddTaskModalProps) {
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Work")
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium")
  const [deadline, setDeadline] = useState("")
  const [remarks, setRemarks] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !deadline) return

    const today = new Date()
    const formattedDate = today.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })

    onAdd({
      date: formattedDate,
      category,
      title: title.trim(),
      priority,
      deadline,
      remarks: remarks.trim() || undefined,
    })

    // Reset form
    setTitle("")
    setCategory("Work")
    setPriority("medium")
    setDeadline("")
    setRemarks("")
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2"
          >
            <div
              className={cn(
                "relative overflow-hidden rounded-3xl p-6",
                "bg-white/70 backdrop-blur-2xl",
                "border border-white/60",
                "shadow-2xl shadow-black/15"
              )}
              style={{ backdropFilter: "blur(50px)" }}
            >
              {/* Glass highlight */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/50 via-transparent to-transparent" />

              <div className="relative">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    Add New Task
                  </h2>
                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-muted/50 text-muted-foreground transition-colors hover:bg-muted"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Title */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <MessageSquare className="h-4 w-4" />
                      Task Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="What needs to be done?"
                      className={cn(
                        "w-full rounded-xl px-4 py-3 text-sm font-medium",
                        "bg-white/50 backdrop-blur-lg",
                        "border border-white/40",
                        "placeholder:text-muted-foreground/50",
                        "outline-none transition-all duration-200",
                        "focus:bg-white/70 focus:border-white/60"
                      )}
                      required
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <Tag className="h-4 w-4" />
                      Category
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={cn(
                            "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                            "border backdrop-blur-lg",
                            category === cat
                              ? "border-violet-300 bg-violet-500/20 text-violet-700"
                              : "border-white/40 bg-white/30 text-muted-foreground hover:bg-white/50"
                          )}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Priority */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <AlertCircle className="h-4 w-4" />
                      Priority
                    </label>
                    <div className="flex gap-2">
                      {priorities.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPriority(p)}
                          className={cn(
                            "flex-1 rounded-xl py-2.5 text-xs font-semibold capitalize transition-all duration-200",
                            "border backdrop-blur-lg",
                            priority === p
                              ? p === "high"
                                ? "border-red-300 bg-red-500/20 text-red-600"
                                : p === "medium"
                                  ? "border-orange-300 bg-orange-500/20 text-orange-600"
                                  : "border-emerald-300 bg-emerald-500/20 text-emerald-600"
                              : "border-white/40 bg-white/30 text-muted-foreground hover:bg-white/50"
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Deadline */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <Calendar className="h-4 w-4" />
                      Deadline
                    </label>
                    <input
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className={cn(
                        "w-full rounded-xl px-4 py-3 text-sm font-medium font-mono",
                        "bg-white/50 backdrop-blur-lg",
                        "border border-white/40",
                        "outline-none transition-all duration-200",
                        "focus:bg-white/70 focus:border-white/60"
                      )}
                      required
                    />
                  </div>

                  {/* Remarks */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <MessageSquare className="h-4 w-4" />
                      Remarks (Optional)
                    </label>
                    <textarea
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="Add any additional notes..."
                      rows={2}
                      className={cn(
                        "w-full resize-none rounded-xl px-4 py-3 text-sm font-medium",
                        "bg-white/50 backdrop-blur-lg",
                        "border border-white/40",
                        "placeholder:text-muted-foreground/50",
                        "outline-none transition-all duration-200",
                        "focus:bg-white/70 focus:border-white/60"
                      )}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={cn(
                      "w-full rounded-xl py-3.5 text-sm font-semibold",
                      "bg-gradient-to-r from-violet-500 to-indigo-600",
                      "text-white shadow-lg shadow-violet-500/25",
                      "transition-all duration-200",
                      "hover:shadow-xl hover:shadow-violet-500/30"
                    )}
                  >
                    Add Task
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
