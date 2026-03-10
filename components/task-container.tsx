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
    title: "새로운 프로젝트 기획안 작성",
    priority: "high",
    deadline: "2026-03-12",
    completed: false,
    remarks: "모바일 화면 최적화 및 접근성 개선에 집중하기.",
  },
  {
    id: "2",
    date: "Mar 11, 2026",
    category: "개인 🙋",
    title: "연간 건강 검진 예약하기",
    priority: "medium",
    deadline: "2026-03-15",
    completed: false,
  },
  {
    id: "3",
    date: "Mar 10, 2026",
    category: "재무 💰",
    title: "2월 지출 결의서 연말 정산 제출",
    priority: "high",
    deadline: "2026-03-13",
    completed: true,
    remarks: "영수증 첨부 필수.",
  },
  {
    id: "4",
    date: "Mar 10, 2026",
    category: "학습 📚",
    title: "웹팩 및 번들러 온라인 강의 수강",
    priority: "low",
    deadline: "2026-03-20",
    completed: false,
    remarks: "모듈 4: 최적화 기법.",
  },
  {
    id: "5",
    date: "Mar 9, 2026",
    category: "건강 🏃‍♀️",
    title: "아침 조깅 및 스트레칭 - 30분",
    priority: "medium",
    deadline: "2026-03-11",
    completed: false,
  },
  {
    id: "6",
    date: "Mar 9, 2026",
    category: "업무 💼",
    title: "팀 주간 회의 발표 자료 준비",
    priority: "high",
    deadline: "2026-03-14",
    completed: false,
    remarks: "핵심 지표: 사용자 참여율 및 구매 전환율 추가.",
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
                {"오늘의 할 일 ✨"}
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
                    전체 {totalCount}개 📝
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 backdrop-blur-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-700">
                    완료 {completedCount}개 🎉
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
                    {searchQuery ? "검색 결과가 없습니다 🔍" : "아직 할 일이 없습니다. 새로 추가해보세요! 🌱"}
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
