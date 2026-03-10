import React, { useEffect, useState } from "react";
import { getInterns, admin_insert, deleteIntern } from "../../api/api";

const Add_Interns = () => {
  const [interns, setInterns] = useState([]);

  const [form, setForm] = useState({
    username: "",
    email: "",
    role: "Intern",
  });

  useEffect(() => {
    list_interns();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // GET INTERNS
  const list_interns = async () => {
    try {
      const res = await getInterns();
      if (res?.data?.success) {
        setInterns(res.data.interns);
      }
    } catch (err) {
      console.error("Fetch Interns Error:", err);
    }
  };

  // ADD INTERN
  const addIntern = async () => {
    if (!form.username || !form.email) {
      return alert("Please fill all fields");
    }

    try {
      const res = await admin_insert(form);

      if (res?.data?.success) {
        alert("Intern added successfully");
        setForm({ username: "", email: "", role: "Intern" });
        list_interns();
      } else {
        alert("Failed to add intern");
      }
    } catch (err) {
      console.error("Add Intern Error:", err);
    }
  };

  // DELETE INTERN
  const deleteInternHandler = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this intern?"
    );
    if (!confirmDelete) return;

    try {
      const res = await deleteIntern(id);

      if (res?.data?.success) {
        alert("Intern deleted successfully");
        list_interns();
      } else {
        alert("Intern delete failed");
      }
    } catch (err) {
      console.error("Delete Intern Error:", err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Add Intern</h2>

      {/* Add Intern Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-8 flex flex-wrap gap-4 items-center">
        <input
          type="text"
          name="username"
          placeholder="Intern Name"
          value={form.username}
          onChange={handleChange}
          className="border px-4 py-2 rounded w-64"
        />

        <input
          type="email"
          name="email"
          placeholder="Intern Email"
          value={form.email}
          onChange={handleChange}
          className="border px-4 py-2 rounded w-72"
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="border px-4 py-2 rounded"
        >
          <option value="Intern">Intern</option>
          <option value="Admin">Admin</option>
        </select>

        <button
          onClick={addIntern}
          className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700"
        >
          Add Intern
        </button>
      </div>

      {/* Intern Table */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Interns List</h2>

        <table className="w-full border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">S no</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {interns.map((intern, idx) => (
              <tr key={intern._id} className="border-b">
                <td className="p-3">{idx + 1}</td>
                <td className="p-3">{intern.username}</td>
                <td className="p-3">{intern.email}</td>
                <td className="p-3">{intern.role}</td>

                <td className="p-3 flex gap-2">
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded">
                    Edit
                  </button>

                  <button
                    onClick={() => deleteInternHandler(intern._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {interns.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No interns available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Add_Interns;