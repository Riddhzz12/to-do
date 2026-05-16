"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all");

  // Load
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add / Update
  const addTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updated = todos.map((t, i) =>
        i === editIndex ? { ...t, text: task } : t
      );
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([
        ...todos,
        { text: task, done: false }
      ]);
    }

    setTask("");
  };

  // Delete
  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // Toggle
  const toggleTask = (index) => {
    const updated = todos.map((t, i) =>
      i === index ? { ...t, done: !t.done } : t
    );
    setTodos(updated);
  };

  // Edit
  const editTask = (index) => {
    setTask(todos[index].text);
    setEditIndex(index);
  };

  // FILTER LOGIC
  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #d9fbe5, #f4fdf7)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      {/* TITLE */}
      <h1
        style={{
          fontSize: "42px",
          fontWeight: "900",
          color: "#1f3b2c",
          marginBottom: "10px",
        }}
      >
        My To-Do ✨
      </h1>

      {/* PROGRESS */}
      <p style={{ color: "#2f6f4e", marginBottom: "8px" }}>
        Progress: {doneCount} / {todos.length}
      </p>

      <div
        style={{
          width: "430px",
          height: "8px",
          background: "#e0e0e0",
          borderRadius: "10px",
          marginBottom: "15px",
        }}
      >
        <div
          style={{
            width: `${todos.length ? (doneCount / todos.length) * 100 : 0}%`,
            height: "100%",
            background: "#2f9e44",
            borderRadius: "10px",
            transition: "0.3s",
          }}
        />
      </div>

      {/* FILTER BUTTONS */}
      <div style={{ marginBottom: "15px" }}>
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              margin: "5px",
              padding: "6px 12px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              background: filter === f ? "#2f9e44" : "#fff",
              color: filter === f ? "white" : "black",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* CARD */}
      <div
        style={{
          width: "430px",
          background: "#fff",
          padding: "25px",
          borderRadius: "18px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
        }}
      >
        {/* INPUT ONLY IN ALL MODE */}
        {filter === "all" && (
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter task..."
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                outline: "none",
              }}
            />

            <button
              onClick={addTask}
              style={{
                padding: "12px 18px",
                background:
                  editIndex !== null ? "#ff9800" : "#2f9e44",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {editIndex !== null ? "Update" : "Add"}
            </button>
          </div>
        )}

        {/* LIST */}
        <ul style={{ marginTop: "20px", padding: 0 }}>
          {filteredTodos.map((t, i) => (
            <li
              key={i}
              style={{
                listStyle: "none",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "12px",
                marginBottom: "10px",
                background: "#f7fff9",
                borderRadius: "12px",
              }}
            >
              {/* CHECKBOX */}
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(todos.indexOf(t))}
              />

              {/* TEXT */}
              <span
                style={{
                  flex: 1,
                  textDecoration: t.done ? "line-through" : "none",
                  color: t.done ? "#888" : "#1f3b2c",
                }}
              >
                {t.text}
              </span>

              {/* EDIT */}
              <button
                onClick={() => editTask(todos.indexOf(t))}
                style={{
                  background: "#2b8a3e",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "8px",
                }}
              >
                Edit
              </button>

              {/* DELETE */}
              <button
                onClick={() => deleteTask(todos.indexOf(t))}
                style={{
                  background: "#e03131",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "8px",
                }}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}