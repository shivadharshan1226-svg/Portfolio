import emailjs from "@emailjs/browser";
import { useRef } from "react";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
  "service_pjcgqoe",   
  "template_o60t35s",
  form.current,
  "YrbsjXIoFusGIdNdm"
)
      .then(
        () => {
          alert("✅ Message Sent Successfully!");
          e.target.reset();
        },
(error) => {
  console.log("EmailJS Error:", error);
  alert(error.text || error.message || "Failed to send message");
}
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-900 py-20 px-8"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Contact Me
        </h2>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-slate-800 p-10 rounded-2xl shadow-lg"
        >

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 text-white">
                Full Name
              </label>

              <input
                type="text"
                name="user_name"
                placeholder="Enter your name"
                required
                className="w-full p-4 rounded-lg bg-slate-700 outline-none text-white"
              />
            </div>

            <div>
              <label className="block mb-2 text-white">
                Email
              </label>

              <input
                type="email"
                name="user_email"
                placeholder="Enter your email"
                required
                className="w-full p-4 rounded-lg bg-slate-700 outline-none text-white"
              />
            </div>

          </div>

          <div className="mt-6">

            <label className="block mb-2 text-white">
              Subject
            </label>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full p-4 rounded-lg bg-slate-700 outline-none text-white"
            />

          </div>

          <div className="mt-6">

            <label className="block mb-2 text-white">
              Message
            </label>

            <textarea
              rows="6"
              name="message"
              placeholder="Type your message..."
              required
              className="w-full p-4 rounded-lg bg-slate-700 outline-none text-white"
            ></textarea>

          </div>

          <button
            type="submit"
            className="mt-8 bg-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-600 transition text-white font-semibold"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;