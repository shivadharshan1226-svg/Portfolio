import SectionTitle from "./SectionTitle";

const services = [
  {
    title: "Full Stack Development",
    description:
      "Building responsive and scalable web applications using React, Node.js, Express, and MySQL.",
  },
  {
    title: "Data Analytics",
    description:
      "Creating interactive dashboards and business insights using Power BI, SQL, Excel, and Python.",
  },
  
];

function Services() {
  return (
    <section
      id="services"
      className="bg-slate-900 py-20 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <SectionTitle title="Services" />

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-slate-800 p-8 rounded-2xl hover:shadow-cyan-500/30 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-300">
                {service.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;