import { MeshGradient } from "@/components/mesh-gradient"
import { TaskContainer } from "@/components/task-container"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <MeshGradient />
      <TaskContainer />
    </main>
  )
}
