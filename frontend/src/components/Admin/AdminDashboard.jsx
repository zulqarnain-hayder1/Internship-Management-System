import { useState, useEffect } from "react";
import {
  getInterns,
  get_tasks,
} from "../../api/api";

const AdminDashboard = () => {
  const [interns, setInterns] = useState([]);
  const [newIntern, setNewIntern] = useState({
    username: "",
    email: "",
    role: "Intern",
  });

  const [tasks, setTasks] = useState([]);
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    fetchInterns();
    get_task()
  
  }, []);
  // get total tasks
  const get_task = async()=>{
      let total_tasks = await get_tasks()
      if(total_tasks?.data?.success){
        setTasks(total_tasks.data.all_tasks)
      }
    }
  // get interns list
  const fetchInterns = async () => {
    try {
      const res = await getInterns();
      if (res?.data?.success) {
        setInterns(res.data.interns);
      }
    } catch (error) {
      console.error("Error fetching interns:", error);
    }
  };
 

  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">Manage Interns</h1>
      </header>

      {/* Add Intern */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Interns */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Total Interns</h3>
          <p className="text-3xl font-bold text-blue-600">{interns.length}</p>
        </div>

        {/* Total Tasks */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Total Tasks Uploaded</h3>
          <p className="text-3xl font-bold text-green-600">{tasks.length}</p>
        </div>

        {/* Total Responses */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Total Responses</h3>
          <p className="text-3xl font-bold text-purple-600">
            {responses.length}
          </p>
        </div>
      </div>

      {/* Interns Table */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Interns List</h2>
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2">S no</th>
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Role</th>
             
            </tr>
          </thead>
          <tbody>
            {interns.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No interns available
                </td>
              </tr>
            )}
            {interns.map((intern, idx) => (
              <tr key={intern._id || idx} className="border-t hover:bg-gray-50">
                <td className="p-2">{idx + 1}</td>
                <td className="p-2">{intern.username}</td>
                <td className="p-2">{intern.email}</td>
                <td className="p-2">{intern.role}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
