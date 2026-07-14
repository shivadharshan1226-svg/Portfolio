function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "MySQL",
    "Python",
    "Git & GitHub",
    "Power BI",
    "MongoDB",
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-900 py-20 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:scale-105 hover:bg-cyan-500 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold">
                {skill}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;