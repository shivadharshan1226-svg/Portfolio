import profile from "../assets/images/profile.jpeg";
import SectionTitle from "./SectionTitle";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-800 flex items-center justify-center px-8"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <img
            src={profile}
            alt="Dharshan "
            className="rounded-3xl shadow-2xl w-full max-w-sm mx-auto"
          />
        </div>

        {/* Right Side */}
        <div>

          <SectionTitle title="About Me" />

          <p className="text-gray-300 text-lg leading-8">
            I'm <span className="text-cyan-400 font-bold">Dharshan C</span>,
            a final-year B.Tech Information Technology student passionate about Data Analytics and Web Development.
            I have hands-on experience in Power BI, SQL, Excel, Python, HTML, CSS, JavaScript, and MySQL. 
             I enjoy building interactive dashboards, developing responsive web applications, and turning data into meaningful insights.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">

            <div className="bg-slate-900 p-6 rounded-xl">
              <h3 className="text-cyan-400 text-2xl font-bold">2+</h3>
              <p>Projects Completed</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl">
              <h3 className="text-cyan-400 text-2xl font-bold">Full Stack</h3>
              <p>Developer</p>
              <h3 className="text-cyan-400 text-2xl font-bold">Data Analyst</h3>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;