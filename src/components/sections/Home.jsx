import { RevealOnScroll } from "../RevealOnScroll";

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="texe-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">
            Hi, Iam Ahmad Noval
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
            I am a full-stack web developer who graduated with a degree in
            information engineering. Experience working on projects through
            Independent Study in the Kampus Merdeka program, volunteering, and
            collaborative projects. As an adaptable learner, I have successfully
            tackled various problem-solving challenges both individually and as
            part of a team. I am motivated to continue growing and contributing.
            Experience
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative 
            overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]"
            >
              View Projects
            </a>
            <a
              href="#contace"
              className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-100 
            hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-500/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
