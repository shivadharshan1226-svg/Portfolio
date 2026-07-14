function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-900 flex items-center justify-center"
    >
      <div className="text-center">

        <h3 className="text-2xl text-gray-400">
          Hello, I'm
        </h3>

        <h1 className="text-7xl font-bold text-cyan-400 mt-4">
          Dharshan C
        </h1>

        <h2 className="text-3xl text-white mt-4">
          Full Stack Developer / Data Analyst
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Passionate about creating responsive websites and data-driven 
          solutions using HTML, CSS, JavaScript, Power BI, SQL, Excel, 
          Python, and MySQL.
        </p>

        <div className="mt-10 flex justify-center gap-6">

          <a
  href="/Dharshan_Resume.pdf"
  download
  className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl text-lg font-semibold transition"
>
  Download Resume
</a>

          <a
  href="#contact"
  className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-8 py-3 rounded-xl text-lg transition"
>
  Contact Me
</a>

        </div>

      </div>
    </section>
  );
}

export default Hero;