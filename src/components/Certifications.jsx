import SectionTitle from "./SectionTitle";

const certifications = [
  {
    title: "Data Analyst Internship",
    organization: "FlexiDigit Technologies",
    year: "2026",
  },
  {
    title: "Power BI Dashboard Development",
    organization: "Self Learning",
    year: "2026",
  },
  {
    title: "Python Programming",
    organization: "Certification",
    year: "2025",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="min-h-screen bg-slate-800 py-20 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <SectionTitle title="Certifications" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((certificate, index) => (
            <div
              key={index}
              className="bg-slate-900 p-8 rounded-2xl hover:shadow-xl hover:shadow-cyan-500/30 transition"
            >
              <h3 className="text-2xl font-bold text-cyan-400">
                {certificate.title}
              </h3>

              <p className="text-gray-300 mt-4">
                {certificate.organization}
              </p>

              <p className="text-gray-500 mt-2">
                {certificate.year}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;