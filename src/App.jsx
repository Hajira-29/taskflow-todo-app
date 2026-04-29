import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");

  // ✅ Load from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [showFinished, setShowFinished] = useState(true);

  // ✅ Edit states
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ➕ ADD TODO
  const handleAdd = () => {
    if (todo.trim() === "") return;

    setTodos([
      ...todos,
      { id: uuidv4(), todo, isCompleted: false }
    ]);

    setTodo("");
  };

  // ❌ DELETE
  const handleDelete = (e, id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  // ✏️ EDIT CLICK
  const handleEdit = (e, id) => {
    const t = todos.find((i) => i.id === id);
    setEditingId(id);
    setEditText(t.todo);
  };

  // 💾 SAVE EDIT
  const handleSaveEdit = (id) => {
    const updated = todos.map((item) =>
      item.id === id ? { ...item, todo: editText } : item
    );

    setTodos(updated);
    setEditingId(null);
    setEditText("");
  };

  // ⌨️ INPUT CHANGE
  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  // ☑️ CHECKBOX
  const handleCheckbox = (e) => {
    const id = e.target.name;

    const updated = todos.map((item) =>
      item.id === id
        ? { ...item, isCompleted: !item.isCompleted }
        : item
    );

    setTodos(updated);
  };

  const toggleFinished = () => {
    setShowFinished(!showFinished);
  };

  return (
    <>
      <Navbar />

      <div className="mx-3 md:container md:mx-auto my-10 rounded-2xl p-6 bg-white shadow-lg min-h-[80vh] md:w-[35%]">

        {/* 🔥 Heading */}
        <h1 className="text-3xl font-bold text-center">
          Organize Your Work Efficiently
        </h1>
        <p className="text-center text-gray-500 mt-1">
          Stay focused. Stay productive.
        </p>

        {/* ➕ Add Todo */}
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-xl font-bold">Add a Task</h2>

          <div className="flex">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              placeholder="Enter your task..."
              className="w-full rounded-full px-4 py-2 border border-gray-300 focus:outline-none"
            />

            <button
              onClick={handleAdd}
              disabled={todo.length <= 0}
              className="bg-indigo-600 hover:bg-indigo-500 transition text-white px-4 py-1 rounded-full mx-2"
            >
              Save
            </button>
          </div>
        </div>

        {/* ☑️ Show Finished */}
        <div className="my-4">
          <input
            type="checkbox"
            checked={showFinished}
            onChange={toggleFinished}
          />{" "}
          Show Finished
        </div>

        <div className="h-[1px] bg-black opacity-10 w-[90%] mx-auto my-2"></div>

        {/* 📋 Todo List */}
        <h2 className="text-2xl font-bold">
          Your Tasks ({todos.length})
        </h2>

        <div className="todos">
          {todos.length === 0 && (
            <div className="text-center text-gray-400 py-5">
              📭 No tasks yet <br />
              <span className="text-sm">Add your first task above</span>
            </div>
          )}

          {todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="flex my-3 justify-between items-center"
                >
                  <div className="flex gap-3 items-center">
                    <input
                      name={item.id}
                      onChange={handleCheckbox}
                      type="checkbox"
                      checked={item.isCompleted}
                    />

                    {/* ✏️ Edit Mode */}
                    {editingId === item.id ? (
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="border px-2 py-1 rounded"
                      />
                    ) : (
                      <div
                        className={
                          item.isCompleted ? "line-through text-gray-400" : ""
                        }
                      >
                        {item.todo}
                      </div>
                    )}
                  </div>

                  {/* 🔘 Buttons */}
                  <div className="flex gap-2">
                    {editingId === item.id ? (
                      <button
                        onClick={() => handleSaveEdit(item.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={(e) => handleEdit(e, item.id)}
                        className="bg-indigo-600 hover:bg-indigo-500 transition p-2 rounded-md text-white"
                      >
                        <FaEdit />
                      </button>
                    )}

                    <button
                      onClick={(e) => handleDelete(e, item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md"
                    >
                      <AiFillDelete />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;