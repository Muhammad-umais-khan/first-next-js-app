export default function About() {
  return (
    <div className=" p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-slate-900 mb-6">About Me</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">Welcome!</h2>
            <p className="text-slate-600 leading-relaxed">
              Hello! I'm a passionate developer who loves building modern web applications. 
              This is my personal space where I share my projects and experiences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">What I Do?</h2>
            <p className="text-slate-600 leading-relaxed">
              I specialize in creating responsive and user-friendly web applications using 
              modern technologies like React, Next.js, and Tailwind CSS.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">Get In Touch!</h2>
            <p className="text-slate-600 leading-relaxed">
              Feel free to reach out if you'd like to collaborate or just want to say hello :)
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}