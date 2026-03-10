import { useState } from 'react';
import { get_tasks } from '../../api/api';
import { useEffect } from 'react';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(()=>{
        list_task();
    },[])

    const list_task = async()=>{
        try{
            const res = await get_tasks();
            if(res?.data?.success){
                setTasks(res.data.all_tasks)
            }
        }catch(err){
            console.log(err)
        }
    }
  return (
    <>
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
            {tasks?.map((task, idx) => (
              <tr key={task._id} className="border-b">
                <td className="p-3">{idx + 1}</td>
                <td className="p-3">{task.title}</td>
                <td className="p-3">{task.description}</td>
                <td className="p-3">{task.deadline}</td>
                <td className="p-3 flex gap-2">
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                  <button onClick={() => deleteTask(task.id)} className="bg-green-600 text-white px-3 py-1 rounded">Complete</button>
                </td>
              </tr>
            ))}
            {tasks?.length === 0 && <tr><td colSpan="5" className="p-4 text-center text-gray-500">No tasks uploaded</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Tasks