import { FaCheckCircle, FaUndo, FaEdit, FaTrash } from "react-icons/fa";

export default function TaskList({
  items,
  loading,
  editingId,
  editTitle,
  setEditTitle,
  toggleStatus,
  startEdit,
  cancelEdit,
  saveEdit,
  deleteTask
}) {
  if (loading) return <p>Loading...</p>;

  if (!items || items.length === 0) {
    return <p className="text-gray-600">No tasks found.</p>;
  }

  return (
    <div className="space-y-2">
      {items.map((task) => {
        const isDone = task.status === "done";

        return (
          <div
            key={task._id}
            className="bg-white shadow p-3 rounded flex justify-between items-center"
          >
            <div className="flex-1">
              {editingId === task._id ? (
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="border p-2 rounded w-full"
                />
              ) : (
                <>
                  <p className="font-medium text-gray-900">{task.title}</p>
                  <span
                    className={`inline-block mt-1 px-2 py-1 text-xs font-semibold rounded-full ${
                      isDone
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {task.status.toUpperCase()}
                  </span>
                </>
              )}
            </div>

            <div className="flex gap-2 ml-3">
              {editingId === task._id ? (
                <>
                  <button
                    type="button"
                    onClick={() => saveEdit(task)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 transition"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => toggleStatus(task)}
                    className={`flex items-center gap-2 px-3 py-1 rounded text-white transition ${
                      isDone
                        ? "bg-gray-600 hover:bg-gray-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {isDone ? <FaUndo /> : <FaCheckCircle />}
                    {isDone ? "Undo" : "Completed"}
                  </button>

                  <button
                    type="button"
                    onClick={() => startEdit(task)}
                    className="flex items-center gap-2 bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    <FaEdit />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteTask(task._id)}
                    className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    <FaTrash />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
