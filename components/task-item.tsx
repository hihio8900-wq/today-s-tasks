"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, ChevronDown, Circle, Flame, AlertTriangle, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Task {
  id: string
  date: string
  category: string
  title: string
  priority: "high" | "medium" | "low"
  deadline: string
  completed: boolean
  remarks?: string
}

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  index: number
}

const priorityConfig = {
  high: {
    icon: Flame,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
  medium: {
    icon: AlertTriangle,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  low: {
    icon: Minus,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
}

const categoryColors: Record<string, string> = {
  업무: "from-blue-400/20 to-indigo-400/20 text-blue-700",
  개인: "from-pink-400/20 to-rose-400/20 text-pink-700",
  건강: "from-emerald-400/20 to-teal-400/20 text-emerald-700",
  재무: "from-amber-400/20 to-yellow-400/20 text-amber-700",
  학습: "from-purple-400/20 to-violet-400/20 text-purple-700",
  default: "from-gray-400/20 to-slate-400/20 text-gray-700",
}

export function TaskItem({ task, onToggle, index }: TaskItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const priorityKey = (task.priority && priorityConfig[task.priority as keyof typeof priorityConfig]) ? task.priority : "low"
  const PriorityIcon = priorityConfig[priorityKey as keyof typeof priorityConfig].icon
  const categoryColor = categoryColors[task.category] || categoryColors.default

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        animate={{
          scale: isHovered ? 1.01 : 1,
          y: isHovered ? -2 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={cn(
          "relative overflow-hidden rounded-2xl p-4 transition-all duration-300",
          "bg-white/40 backdrop-blur-xl",
          "border border-white/50",
          "shadow-lg shadow-black/5",
          isHovered && "bg-white/60 border-white/70 shadow-xl shadow-black/10"
        )}
        style={{
          backdropFilter: isHovered ? "blur(60px)" : "blur(40px)",
        }}
      >
        {/* Glass highlight effect */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-60" />

        <div className="relative flex items-start gap-4">
          {/* Check Circle */}
          <motion.button
            onClick={() => onToggle(task.id)}
            whileTap={{ scale: 0.9 }}
            className="relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center"
            aria-label={task.completed ? "미완료로 표시" : "완료로 표시"}
          >
            <AnimatePresence mode="wait">
              {task.completed ? (
                <motion.div
                  key="checked"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/30"
                >
                  <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                </motion.div>
              ) : (
                <motion.div
                  key="unchecked"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="relative"
                >
                  <Circle className="h-6 w-6 text-gray-300 transition-colors group-hover:text-gray-400" strokeWidth={2} />
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: isHovered ? 1 : 0 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="h-3 w-3 rounded-full bg-gray-200" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Content */}
          <div className="min-w-0 flex-1">
            {/* Top row: Date & Category */}
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground/70">
                {task.date}
              </span>
              <span className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                "bg-gradient-to-r backdrop-blur-md",
                "border border-white/40",
                categoryColor
              )}>
                {task.category}
              </span>
            </div>

            {/* Title */}
            <h3 className={cn(
              "text-base font-semibold leading-snug tracking-tight text-foreground transition-all duration-300",
              task.completed && "text-muted-foreground/60 line-through"
            )}>
              {task.title}
            </h3>

            {/* Bottom row: Priority, Deadline */}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              {/* Priority */}
              <div className={cn(
                "flex items-center gap-1 rounded-md px-2 py-0.5",
                priorityConfig[priorityKey as keyof typeof priorityConfig].bgColor
              )}>
                <PriorityIcon className={cn("h-3.5 w-3.5", priorityConfig[priorityKey as keyof typeof priorityConfig].color)} />
                <span className={cn("text-xs font-medium capitalize", priorityConfig[priorityKey as keyof typeof priorityConfig].color)}>
                  {priorityKey === 'high' ? '높음 🔥' : priorityKey === 'medium' ? '보통 ⭐' : '낮음 🍃'}
                </span>
              </div>

              {/* Deadline */}
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="font-medium">마감:</span>
                <span className="font-mono text-foreground/80">{task.deadline}</span>
              </div>
            </div>

            {/* Remarks (Expandable) */}
            {task.remarks && (
              <div className="mt-3">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex items-center gap-1 text-xs font-medium text-muted-foreground/70 transition-colors hover:text-muted-foreground"
                >
                  <motion.span
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </motion.span>
                  {isExpanded ? "참고 사항 숨기기" : "참고 사항 열기"}
                </button>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="mt-2 overflow-hidden text-sm leading-relaxed text-muted-foreground/80"
                    >
                      {task.remarks}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
