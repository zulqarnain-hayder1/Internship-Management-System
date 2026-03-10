function Courses() {

  const courses = [
    { id:1, title:"Web Development", teacher:"John" },
    { id:2, title:"Python Programming", teacher:"Sarah" },
    { id:3, title:"Cyber Security", teacher:"Ali" },
  ]

  return (

    <section className="py-16 px-10">

      <h2 className="text-3xl font-bold text-center mb-12">
        Popular Courses
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {courses.map((course)=>(
          <div key={course.id}
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

            <h3 className="text-xl font-semibold mb-2">
              {course.title}
            </h3>

            <p className="text-gray-500 mb-4">
              Instructor: {course.teacher}
            </p>

            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              View Course
            </button>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Courses