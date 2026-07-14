function Experience() {
  const experiences = [
    {
      title: "Data Analyst Intern",
      company: "FlexiDigit Technologies",
      duration: "12/June/2026 - 12/July/2026",
      description:
        "Built interactive Power BI dashboards, analyzed fleet management data, created KPIs, and generated business insights using Excel, SQL, and Power BI."
    },
    {
      title: "Web Development Intern",
      company: "EK IT Solutions",
      duration: "17/December/2025 - 30/December/2025",
      description:
        "Built responsive web pages using HTML, CSS, and JavaScript while gaining hands-on experience in front-end web development."
    },
    {
      title: "B.Tech Information Technology",
      company: "M.A.M College of Engineering and Technology",
      duration: "2023 - 2027",
      description:
        "Focused on Full Stack Development, AI, Machine Learning, Database Management Systems, and Data Analytics."
    }
  ];

  return (
    <section
      id="experience"
      className="min-h-screen bg-slate-800 py-20 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Experience & Education
        </h2>

        <div className="space-y-8">

          {experiences.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl p-8 shadow-lg hover:shadow-cyan-500/40 transition"
            >
              <h3 className="text-3xl font-bold text-cyan-400">
                {item.title}
              </h3>

              <h4 className="text-xl mt-2">
                {item.company}
              </h4>

              <p className="text-gray-400 mt-2">
                {item.duration}
              </p>

              <p className="text-gray-300 mt-6">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;