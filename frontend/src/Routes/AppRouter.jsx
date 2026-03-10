import { Routes, Route } from "react-router-dom";
import LoginUser from "../components/Login";
import AdminDashboard from "../components/Admin/AdminDashboard";
import InternDashboard from "../components/Interns/InternDashboard";
import RegisterUser from "../components/Register";
import Home from "../components/Home";
import AdminUploadTask from "../components/Admin/AdminUploadTask";
import AdminLayout from "../components/Admin/AdminLayout";
import InternLayout from "../components/Interns/InternLayout";
import Courses from "../components/Interns/Course";
import Tasks from "../components/Interns/Tasks";
import Add_Interns from "../components/Admin/Add_Interns";
import Profile from "../components/Admin/Profile";
import InternProfile from "../components/Interns/InternProfile";

const AppRouter = () => {
  return (
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginUser />} />
        <Route path="/register" element={<RegisterUser />} />
       

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="add-task" element={<AdminUploadTask />} />
          <Route path="add-intern" element={<Add_Interns />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="/intern" element={<InternLayout/>}>
          <Route index element={<InternDashboard />} />
          <Route path="get-tasks" element={<Tasks/>} />
          <Route path="courses" element={<Courses/>} />
          <Route path="profile" element={<InternProfile/>} />
        </Route>
      </Routes>
 
  );
};

export default AppRouter;