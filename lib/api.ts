import { Task } from "@/components/task-item";

const GAS_URL = "https://script.google.com/macros/s/AKfycbwLHu8ObAr2JhSYNnE6r4mgAPmS0lx61rjhEVhkjD_XwoUmIiK2baIdl51WNnIK-vb_Hg/exec";

export async function fetchTasks(tab: string = "today"): Promise<Task[]> {
    try {
        const response = await fetch(`${GAS_URL}?tab=${tab}`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.status === "success") {
            return result.data as Task[];
        } else {
            console.error("Failed to fetch tasks from GAS:", result.message);
            return [];
        }
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return [];
    }
}

export async function saveTasks(tab: string, tasks: Task[]): Promise<boolean> {
    try {
        const response = await fetch(GAS_URL, {
            method: "POST",
            body: JSON.stringify({
                tab,
                tasks,
            }),
            // no-cors is often required for GAS POST requests from browser
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8",
            },
        });
        // With no-cors, we can't reliably read the JSON response, but if fetch doesn't throw, it likely succeeded.
        return true;
    } catch (error) {
        console.error("Error saving tasks:", error);
        return false;
    }
}
