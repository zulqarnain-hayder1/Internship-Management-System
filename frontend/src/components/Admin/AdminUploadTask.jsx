import { useState, useEffect } from "react";
import { delete_task, get_tasks, add_task, update_task } from "../../api/api";

const AdminUploadTask = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
  });

  // State for Edit Modal
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editTask, setEditTask] = useState({
    id: "",
    title: "",
    description: "",
    deadline: "",
  });

  useEffect(() => {
    list_task();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleEditChange = (e) =>
    setEditTask({ ...editTask, [e.target.name]: e.target.value });

  // Add Task
  const addTask = async () => {
    if (!form.title || !form.description || !form.deadline) {
      return alert("Please fill all fields");
    }
    try {
      const res = await add_task(form);
      if (res?.data?.success) {
        alert("Task uploaded successfully");
        setForm({ title: "", description: "", deadline: "" });
        list_task();
      } else {
        alert("Task upload failed");
      }
    } catch (err) {
      console.error("Add Task Error:", err);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );
    if (!confirmDelete) return;

    try {
      const res = await delete_task(id);
      if (res?.data?.success) {
        alert("Task deleted successfully");
        list_task();
      } else {
        alert("Task delete failed");
      }
    } catch (err) {
      console.error("Delete Task Error:", err);
    }
  };

  // Open Edit Modal
  const openEditModal = (task) => {
    setEditTask({
      id: task._id,
      title: task.title,
      description: task.description,
      deadline: task.deadline,
    });
    setIsEditOpen(true);
  };

  // Update Task
  const saveEditTask = async () => {
    if (!editTask.title || !editTask.description || !editTask.deadline) {
      return alert("Please fill all fields");
    }
    try {
      const res = await update_task(editTask.id, {
        title: editTask.title,
        description: editTask.description,
        deadline: editTask.deadline,
      });
      if (res?.data?.success) {
        alert("Task updated successfully");
        setIsEditOpen(false);
        list_task();
      } else {
        alert("Task update failed");
      }
    } catch (err) {
      console.error("Update Task Error:", err);
    }
  };

  const list_task = () => {
    get_tasks().then((res) => {
      if (res?.data?.success) {
        setTasks(res.data.all_tasks);
      }
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Upload Task</h2>

      {/* Upload Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-8 flex flex-wrap gap-4 items-center">
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={form.title}
          onChange={handleChange}
          className="border px-4 py-2 rounded w-64"
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border px-4 py-2 rounded w-72"
        />
        <input
          type="date"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
          className="border px-4 py-2 rounded"
        />
        <button
          onClick={addTask}
          className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700"
        >
          Upload Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Tasks List</h2>
        <table className="w-full border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">S no</th>
              <th className="p-3">Title</th>
              <th className="p-3">Description</th>
              <th className="p-3">Deadline</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, idx) => (
              <tr key={task._id || idx} className="border-b">
                <td className="p-3">{idx + 1}</td>
                <td className="p-3">{task.title}</td>
                <td className="p-3">{task.description}</td>
                <td className="p-3">{task.deadline}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => openEditModal(task)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTask(task._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No tasks uploaded
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm bg-black/20">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Edit Task</h3>
            <input
              type="text"
              name="title"
              placeholder="Task Title"
              value={editTask.title}
              onChange={handleEditChange}
              className="border px-4 py-2 rounded w-full mb-3"
            />
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={editTask.description}
              onChange={handleEditChange}
              className="border px-4 py-2 rounded w-full mb-3"
            />
            <input
              type="date"
              name="deadline"
              value={editTask.deadline}
              onChange={handleEditChange}
              className="border px-4 py-2 rounded w-full mb-3"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsEditOpen(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={saveEditTask}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUploadTask;
