"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FloatingNavProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onAddTask: () => void
}

export function FloatingNav({ searchQuery, onSearchChange, onAddTask }: FloatingNavProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        delay: 0.5
      }}
      className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 px-4 sm:px-0"
    >
      <motion.div
        className={cn(
          "relative flex items-center gap-3 rounded-[22px] p-2",
          "bg-white/60 backdrop-blur-2xl",
          "border border-white/60",
          "shadow-2xl shadow-black/10",
          "transition-all duration-300",
          isFocused && "bg-white/80 border-white/80 shadow-2xl shadow-black/15"
        )}
        style={{
          backdropFilter: "blur(50px)",
        }}
      >
        {/* Glass highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-[22px] bg-gradient-to-b from-white/50 via-transparent to-transparent opacity-80" />

        {/* Search Input */}
        <div className="relative flex flex-1 items-center">
          <Search className="absolute left-3 h-4.5 w-4.5 text-muted-foreground/60" />
          <input
            type="text"
            placeholder="검색..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={cn(
              "h-11 w-full rounded-2xl bg-white/40 pl-10 pr-10 text-sm font-medium",
              "placeholder:text-muted-foreground/50",
              "border border-transparent",
              "outline-none transition-all duration-200",
              "focus:bg-white/60 focus:border-white/50"
            )}
          />
          <AnimatePresence>
            {searchQuery && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                onClick={() => onSearchChange("")}
                className="absolute right-3 flex h-5 w-5 items-center justify-center rounded-full bg-muted/50 text-muted-foreground/70 transition-colors hover:bg-muted hover:text-muted-foreground"
              >
                <X className="h-3 w-3" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Add Button */}
        <motion.button
          onClick={onAddTask}
          whileHover={{ scale: 1.05, rotate: 15 }}
          whileTap={{ scale: 0.95, rotate: -15 }}
          className={cn(
            "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
            "bg-gradient-to-br from-violet-500 to-indigo-600",
            "text-white shadow-lg shadow-violet-500/30",
            "transition-all duration-200",
            "hover:shadow-xl hover:shadow-violet-500/40"
          )}
          aria-label="새 작업 추가"
        >
          {/* Button highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/25 to-transparent" />
          <Plus className="relative h-5 w-5" strokeWidth={2.5} />
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
