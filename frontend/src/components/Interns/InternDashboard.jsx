
const InternDashboard = () => {


  
  return (
    <div className="min-h-screen flex bg-gray-100 font-sans">
      {/* Sidebar */}
      
      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Welcome, </h1>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-500 transition-colors duration-300">
            Logout
          </button>
        </header>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-xl font-bold mb-2">Tasks Assigned</h2>
            <p className="text-gray-600">You have 5 tasks pending this week.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-xl font-bold mb-2">Completed Tasks</h2>
            <p className="text-gray-600">You completed 12 tasks last week.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-xl font-bold mb-2">Reports</h2>
            <p className="text-gray-600">You have 2 new reports to review.</p>
          </div>
        </div>

        {/* Activity Section */}
        <section className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
          <ul className="space-y-4">
            <li className="bg-white p-4 rounded-lg shadow hover:bg-gray-50 transition-colors duration-300">
              Completed task: "Update project documentation"
            </li>
            <li className="bg-white p-4 rounded-lg shadow hover:bg-gray-50 transition-colors duration-300">
              Submitted report: "Weekly Progress Report"
            </li>
            <li className="bg-white p-4 rounded-lg shadow hover:bg-gray-50 transition-colors duration-300">
              Assigned task: "Prepare presentation slides"
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default InternDashboard;