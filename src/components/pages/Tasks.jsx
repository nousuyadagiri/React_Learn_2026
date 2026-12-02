import React, { useReducer, useState, useEffect } from "react";
import { useAuth } from "../context/AuthProvider";
import { useToast } from "../context/ToastProvider";
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react";

// 1. Define action types as constants to avoid typos
const ACTIONS = {
  ADD: "ADD_TASK",
  TOGGLE: "TOGGLE_TASK",
  DELETE: "DELETE_TASK",
  CLEAR_COMPLETED: "CLEAR_COMPLETED",
  SET_FILTER: "SET_FILTER",
};

// 2. Reducer function: (currentState, action) => newState
//    Must be a PURE function (never mutate state directly; always return a new object/array)
function tasksReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD: {
      const newTask = {
        id: Date.now(),
        text: action.payload,
        completed: false,
      };
      return { ...state, items: [newTask, ...state.items] };
    }

    case ACTIONS.TOGGLE: {
      return {
        ...state,
        items: state.items.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task,
        ),
      };
    }

    case ACTIONS.DELETE: {
      return {
        ...state,
        items: state.items.filter((task) => task.id !== action.payload),
      };
    }

    case ACTIONS.CLEAR_COMPLETED: {
      return {
        ...state,
        items: state.items.filter((task) => !task.completed),
      };
    }

    case ACTIONS.SET_FILTER: {
      return { ...state, filter: action.payload };
    }

    default:
      return state;
  }
}

const Tasks = () => {
  const { user } = useAuth();
  const toast = useToast();
  const storageKey = `tasks_${user?.id || "guest"}`;

  // 3. Lazy initializer: reads initial tasks from localStorage only once on mount
  const initState = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      return {
        items: saved ? JSON.parse(saved) : [],
        filter: "all", // "all" | "active" | "completed"
      };
    } catch {
      return { items: [], filter: "all" };
    }
  };

  // 4. useReducer returns [state, dispatch]
  const [state, dispatch] = useReducer(tasksReducer, undefined, initState);
  const [input, setInput] = useState("");

  // Sync tasks to localStorage whenever state.items changes
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state.items));
  }, [state.items, storageKey]);

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    dispatch({ type: ACTIONS.ADD, payload: trimmed });
    setInput("");
    toast.success("Task added");
  };

  // Derived state: filter items based on state.filter
  const filteredTasks = state.items.filter((task) => {
    if (state.filter === "active") return !task.completed;
    if (state.filter === "completed") return task.completed;
    return true;
  });

  const activeCount = state.items.filter((t) => !t.completed).length;

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header */}
      <section className="pb-6 border-b border-white/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
          Step 1 &middot; useReducer
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {user?.firstName ? `${user.firstName}'s Tasks` : "Tasks"}
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          {activeCount} active {activeCount === 1 ? "task" : "tasks"} remaining
        </p>
      </section>

      {/* Add Task Form */}
      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 bg-white/[0.04] border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </form>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => dispatch({ type: ACTIONS.SET_FILTER, payload: f })}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                state.filter === f
                  ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30"
                  : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {state.items.some((t) => t.completed) && (
          <button
            type="button"
            onClick={() => {
              dispatch({ type: ACTIONS.CLEAR_COMPLETED });
              toast.info("Cleared completed tasks");
            }}
            className="text-xs text-zinc-400 hover:text-rose-400 transition-colors"
          >
            Clear completed
          </button>
        )}
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 text-center text-sm text-zinc-500">
            No {state.filter === "all" ? "" : state.filter} tasks yet.
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between gap-3 bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 transition-all"
            >
              <button
                type="button"
                onClick={() =>
                  dispatch({ type: ACTIONS.TOGGLE, payload: task.id })
                }
                className="flex items-center gap-3 text-left flex-1 min-w-0"
              >
                {task.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                ) : (
                  <Circle className="h-5 w-5 text-zinc-500 shrink-0" />
                )}
                <span
                  className={`text-sm truncate ${
                    task.completed
                      ? "line-through text-zinc-500"
                      : "text-zinc-100"
                  }`}
                >
                  {task.text}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  dispatch({ type: ACTIONS.DELETE, payload: task.id });
                  toast.info("Task deleted");
                }}
                aria-label="Delete task"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Tasks;
