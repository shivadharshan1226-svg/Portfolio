import SectionTitle from "./SectionTitle";
import bloodbank from "../assets/images/bloodbank.png";
import fleetdashboard from "../assets/images/fleetdashboard.png";
const projects = [
  {
    image: bloodbank,
    title: "Blood Bank Management",
    description:
      "A responsive website that connects blood donors with recipients.",
    tech: "HTML, CSS, JavaScript",
    github: "#",
    demo: "#",
  },
  
  {
    image: fleetdashboard,
    title: "Fleet Management Dashboard",
    description:
      "Power BI dashboard for vehicle utilization, maintenance, and fuel analysis.",
    tech: "Power BI, Excel",
    github: "#",
    demo: "#",
  },

];

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-900 py-20 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <SectionTitle title="Projects" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl overflow-hidden p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/30"
            >
             <img
  src={project.image}
  alt={project.title}
  className="w-full h-52 object-cover rounded-xl mb-5 transition duration-300 hover:scale-105"
/>

              <h3 className="text-2xl font-bold text-cyan-400">
                {project.title}
              </h3>

              <p className="text-gray-300 mt-3">
                {project.description}
              </p>

              <p className="text-cyan-300 mt-4">
                {project.tech}
              </p>

              <div className="flex gap-4 mt-6">

                <a
                  href={project.github}
                  className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  className="border border-cyan-400 px-5 py-2 rounded-lg hover:bg-cyan-400 hover:text-black"
                >
                  Live
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;