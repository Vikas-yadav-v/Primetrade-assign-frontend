import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import TaskFilter from "../components/task/TaskFilter";
import TaskList from "../components/task/TaskList";

import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask
} from "../store/task/taskSlice";

export default function Tasks() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.tasks);

  const [title, setTitle] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    dispatch(fetchTasks({ search, status }));
  }, [dispatch, search, status]);

  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    await dispatch(createTask({ title }));
    setTitle("");
  };

  const toggleStatus = (task) => {
    dispatch(
      updateTask({
        id: task._id,
        data: {
          title: task.title,
          status: task.status === "pending" ? "done" : "pending"
        }
      })
    );
  };

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
  };

  const saveEdit = async (task) => {
    if (!editTitle.trim()) return;

    await dispatch(
      updateTask({
        id: task._id,
        data: {
          title: editTitle,
          status: task.status
        }
      })
    );

    cancelEdit();
  };

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Tasks</h1>

        <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New task title..."
            className="border p-2 flex-1 rounded"
          />

          <button
            type="submit"
            className="bg-green-600 text-white px-4 rounded hover:bg-green-700 transition"
          >
            Add
          </button>
        </form>

        <TaskFilter
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        <TaskList
          items={items}
          loading={loading}
          editingId={editingId}
          editTitle={editTitle}
          setEditTitle={setEditTitle}
          toggleStatus={toggleStatus}
          startEdit={startEdit}
          cancelEdit={cancelEdit}
          saveEdit={saveEdit}
          deleteTask={(id) => dispatch(deleteTask(id))}
        />
      </div>
    </div>
  );
}
