import { Outlet } from "react-router-dom";
import InternNav from "./InternNav"

const InternLayout = () => {
  return (
    <>
     <div className="min-h-screen flex bg-gray-100 font-sans">
      {/* Sidebar */}
      <InternNav />

      {/* Main content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
    </>
  )
}

export default InternLayout