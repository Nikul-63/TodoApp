import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";


const API = import.meta.env.VITE_API_URL || "http://localhost:5000/todos";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // loads todo when page opens
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  const addTodo = async (e) => {
    e.preventDefault();

    if(!text.trim()) return;

    await axios.post(API, { text });
    setText("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };


  return (
    <>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-start justify-center px-4 pt-16 pb-12">
        <div className="w-full max-w-md rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl shadow-black/50 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">My Todo App</h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Stay focused and check things off
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              {todos.length} {todos.length === 1 ? "task" : "tasks"}
            </span>
          </div>

          {/* Form */}
          <form onSubmit={addTodo} className="flex gap-2.5 mb-6">
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="what needs to get done?" className="flex-1 rounded-xl bg-slate-950/80 border border-slate-700/80 px-3.5 py-2.5 text-sm text-slate-100 placholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 transition" />
            <button type="submit" className="rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-sm font-medium px-4 py-2.5 shadow-lg shadow-indigo-600/25 transition cursor-pointer">
              Add
            </button>
          </form>

          {/* Lists new */}
          {todos.length === 0 ? (
            <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-800 text-slate-400 text-sm">
              No tasks yet - add your first todo above.
            </div>
          ) : (
            <ul className="space-y-2.5">
              {todos.map((todo) => (
                <li key={todo._id}
                className="group flex items-center justify-between gap-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 px-3.5 py-3  transition">
                  <span className="text-sm text-slate-100 break-words leading-snug">
                    {todo.text}
                  </span>
                  <button type="button" onClick={() => deleteTodo(todo._id)} aria-label={`Delete ${todo.text}`}
                    className="shrink-0 h-7 w-7 rounded-lg text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 active:scale-95 transition flex items-center justify-center cursor-pointer">
                    X
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}

export default App;