import axios, { AxiosError } from "axios";

const BASE_URL = "http://localhost:2000"; 
//! AUTH ROUTES
export const login = (data) => axios.post(`${BASE_URL}/login`, data);
export const register = (data) => axios.post(`${BASE_URL}/register`, data);

//** admin routes */
export const getInterns = () => axios.get(`${BASE_URL}/admin/get-interns`);
export const deleteIntern = (id)=> axios.delete(`${BASE_URL}/admin/delete-intern/${id}`);
export const admin_insert =(intern)=> axios.post(`${BASE_URL}/admin/add-intern`,intern)
export const admin_info = () => axios.get(`${BASE_URL}/admin/admin-info`)
export const update_admin_info = (data)=> axios.put(`${BASE_URL}/admin/update-admin`,data)
export const update_task = (id, data)=> axios.put(`${BASE_URL}/admin/update-task/${id}`,data)

//** task update*/
export const add_task = (task)=> axios.post(`${BASE_URL}/admin/add-task`,task)
export const get_tasks = () => axios.get(`${BASE_URL}/admin/get-tasks`)
export const delete_task = (id) => axios.delete(`${BASE_URL}/admin/delete-task/${id}`)

export const getTasks = (internId) => axios.get(`${BASE_URL}/tasks/${internId}`);
export const submitTask = (submission) => axios.post(`${BASE_URL}/submission`, submission);

// ** intern routes */
export const get_task =()=> axios.get(`${BASE_URL}/interns/get-tasks`)
// Intern API calls
export const intern_info = () => axios.get(`${BASE_URL}/interns/intern-info`)
export const update_intern_info = (internId, data) => axios.put(`${BASE_URL}/interns/update-intern/${internId}`, data)