import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { FiFolder } from "react-icons/fi";
export default function Home() {
  return (
    <main className="bg-[#07152d] text-[#ccd6f6] min-h-screen font-sans">

      {/* LEFT SOCIAL ICONS */}
<div className="fixed left-8 bottom-0 hidden lg:flex flex-col items-center gap-6 z-50">

  <a
    href="https://github.com/sandhya9186"
    target="_blank"
    className="text-cyan-300 text-2xl hover:-translate-y-2 hover:text-white transition-all duration-300"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/sandhya-bettari-a0879b35a/"
    target="_blank"
    className="text-cyan-300 text-2xl hover:-translate-y-2 hover:text-white transition-all duration-300"
  >
    <FaLinkedinIn />
  </a>

  

  <div className="w-[1px] h-32 bg-slate-500 mt-4"></div>

</div>

      {/* RIGHT EMAIL */}
      <div className="fixed right-8 bottom-0 hidden lg:flex flex-col items-center z-50">
        <p className="[writing-mode:vertical-rl] tracking-[0.3em] text-cyan-300">
          bettarisandhya@gmail.com
        </p>

        <div className="w-[1px] h-32 bg-slate-500 mt-6"></div>
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#07152d]/80 border-b border-cyan-400/10">

        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <div className="border border-cyan-300 text-cyan-300 w-12 h-12 flex items-center justify-center rounded-lg text-xl font-bold">
            S
          </div>

          <div className="hidden md:flex gap-10 text-sm font-mono">

            <a href="#about" className="hover:text-cyan-300 transition">
              01. About
            </a>


            <a href="#skills" className="hover:text-cyan-300 transition">
              02. Skills
            </a>

            <a href="#projects" className="hover:text-cyan-300 transition">
              03. Projects
            </a>

            <a href="#certificates" className="hover:text-cyan-300 transition">
              04. Certificates
            </a>

            <a href="#contact" className="hover:text-cyan-300 transition">
              05. Contact
            </a>

          </div>

         <a href="https://drive.google.com/file/d/10AEUu-pUPfHuKmfOSe_pr0kNb1Hbs8rb/view?usp=drive_link" target="_blank" rel="noopener noreferrer"className="border border-cyan-300px-5 py-2rounded-md text-cyan-300
          hover:bg-cyan-300 hover:text-black transition ">Resume</a>

        </div>

      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center">

        <div className="max-w-6xl mx-auto px-8">

         
          <p className="text-cyan-300 mb-4 text-lg">
            Hello I'm
          </p>

          <h1 className="text-7xl md:text-8xl font-bold mb-4">
            Sandhya Bettari.
          </h1>

          <h2 className="text-5xl md:text-7xl font-bold text-slate-400 mb-10 leading-tight">
            I love exploring new things!
          </h2>

          <p className="max-w-3xl text-slate-400 text-xl leading-10 mb-12">
            I’m a Final Year Passionate Information Technology student skilled in web development, programming, and database management, with a strong focus on creating innovative digital solutions.
          </p>

       <a
  href="mailto:ettarisandhya@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-block
    border border-cyan-300
    text-cyan-300
    px-8 py-4
    rounded-lg
    hover:bg-cyan-300
    hover:text-black
    transition
  "
>
  Get In Touch
</a>

        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="py-32">

        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-5xl font-bold mb-20">
            <span className="text-cyan-300">01.</span> About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-20 items-center">

            <div>

              <p className="text-slate-400 text-lg leading-10 mb-8">
                Hello! I’m Sandhya, a passionate  Information Technology student
                who loves building futuristic applications and solving real-world problems.
              </p>

              <p className="text-slate-400 text-lg leading-10 mb-10">
                I enjoy learning new technologies, building AI projects,
                exploring software engineering, and creating modern UI experiences.
              </p>

              <div className="grid grid-cols-2 gap-5 text-cyan-300 font-mono">

                <p>▹ Coding</p>
                <p>▹ Problem Solving</p>
                <p>▹ AI Research</p>
                <p>▹ Reading Blogs</p>
                <p>▹ Team Management</p>
                <p>▹ UI Designing</p>

              </div>

            </div>

            <div className="flex justify-center">

              <div className="relative">

                <div className="absolute inset-0 border-2 border-cyan-300 rounded-xl translate-x-5 translate-y-5"></div>

                <img
                  src="images/myphoto.jpg" 
                  alt="profile"
                  className="relative w-[350px] rounded-xl grayscale hover:grayscale-0 transition duration-500"
                />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* SKILLS */}
      <section id="skills" className="py-32">

        <div className="max-w-6xl mx-auto px-8">

          <h2 className="text-5xl font-bold mb-20">
            <span className="text-cyan-300">02.</span> Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            {[
              "Python",
              "React",
              "Node.js",
              "javascript",
              "java",
              "ML",
              "DSA",
              "Git",
              "MOngoDB",
              "SQL",
              "Angular",
              "AI"
            ].map((skill) => (

              <div
                key={skill}
                className="bg-[#112240] rounded-xl p-8 border border-cyan-400/10 hover:border-cyan-300 hover:-translate-y-2 transition duration-300"
              >

                <h3 className="text-2xl font-semibold text-center">
                  {skill}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* PROJECTS */}
<section id="projects" className="py-32">

  <div className="max-w-6xl mx-auto px-8">

    <h2 className="text-5xl font-bold mb-24">
      <span className="text-cyan-300">03.</span> Some Things I've Built
    </h2>

    <div className="space-y-40">

      {[
        {
          title: "Style Cart",
          description:
            "A responsive e-commerce clothing website with shopping cart, search functionality and modern UI design.",
          image: "/images/stylecart.png",
          github:"https://github.com/sandhya9186/Style_Cart",
          live:"https://stylecartecommerce.netlify.app/",
          tech: ["HTML", "CSS", "JavaScript"],
        },

        {
          title: "PrimeRide",
          description:
            "A full-stack car rental web application where users can book cars for hours, days or months easily.",
          image: "/images/primeride.png",
          github: "https://github.com/sandhya9186/Primeride",
          live: "https://primeride.netlify.app/",
          tech: ["Node.js", "Express.js", "MySQL", "JavaScript"],
        },

        {
          title: "MediAI Website",
          description:
            "MediAI Predict is a web-based intelligent disease prediction system developed using the MERN stack. The main objective of this system is to predict possible diseases based on symptoms entered by users by integrating machine learning techniques into a full-stack web application..",
          image: "/images/mediAI.png",
          github: "https://github.com/sandhya9186/MediAI-Predict",
          live: "https://agent-69fd68bda345dbef632882f9--mediaipredict.netlify.app/",
          tech: ["MongoDB", "Express.js", "React.js","Node.js"],
        },

      ].map((project, index) => (

        <div
          key={index}
          className={`
            grid md:grid-cols-2 gap-16 items-center
            ${index % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""}
          `}
        >

          {/* PROJECT IMAGE */}
          <div>

            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >

              <img
                src={project.image}
                alt={project.title}
                className="
                  rounded-xl
                  opacity-80
                  hover:opacity-100
                  hover:scale-105
                  transition
                  duration-300
                  cursor-pointer
                  shadow-2xl
                "
              />

            </a>

          </div>

          {/* PROJECT CONTENT */}
          <div
            className={`
              ${index % 2 !== 0 ? "md:text-right" : ""}
            `}
          >

            <p className="text-cyan-300 font-mono mb-3">
              Featured Project
            </p>

            <h3 className="text-4xl font-bold mb-6">
              {project.title}
            </h3>

            <div className="bg-[#112240] p-8 rounded-xl mb-8 shadow-xl">

              <p className="text-slate-400 text-lg leading-9">
                {project.description}
              </p>

            </div>

            {/* TECH STACK */}
            <div
              className={`
                flex gap-5 flex-wrap text-cyan-300 font-mono mb-8
                ${index % 2 !== 0 ? "md:justify-end" : ""}
              `}
            >

              {project.tech.map((tech, i) => (
                <p key={i}>{tech}</p>
              ))}

            </div>

            {/* ICONS */}
            <div className="flex gap-6 text-3xl text-slate-300">

  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-cyan-300 transition"
  >
    <i className="ri-github-fill"></i>
  </a>

  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-cyan-300 transition"
  >
    <i className="ri-external-link-line"></i>
  </a>

</div>

          </div>

        </div>

      ))}

    </div>

  </div>
{/* OTHER PROJECTS */}
<section className="py-24">

  <div className="max-w-6xl mx-auto px-8">

    <h2 className="text-5xl font-bold text-center mb-4">
      Other Noteworthy and Current Projects
    </h2>

    <p className="text-cyan-300 text-center font-mono mb-20">
      View Complete List of Projects/Codes
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      {[
  {
    title: "Calculator",
    description:
      "A Java-based calculator that performs arithmetic operations like addition, subtraction, multiplication and division.",
    github: "https://github.com/sandhya9186/calculator",
    live: "https://github.com/sandhya9186/calculator",
    tech: ["Java"],
  },

  {
    title: "Rock Paper Scissor",
    description:
      "A classic Rock-Paper-Scissors game where two players choose options and the winner is decided automatically.",
    github: "https://github.com/sandhya9186/RockPaperScissor",
    live: "https://github.com/sandhya9186/RockPaperScissor",
    tech: ["Java"],
  },

  {
    title: "Tic Tac Toe",
    description:
      "A simple Tic-Tac-Toe game built using Java where two players can play on a 3x3 grid.",
    github: "https://github.com/sandhya9186/TicTacToe",
    live: "https://github.com/sandhya9186/TicTacToe",
    tech: ["Java"],
  },



      ].map((project, index) => (

        <div
          key={index}
          className="
            bg-[#112240]
            p-8
            rounded-xl
            hover:-translate-y-2
            transition
            duration-300
            shadow-xl
            flex
            flex-col
            justify-between
          "
        >

          {/* TOP */}
          <div>

            <div className="flex justify-between items-center mb-10">

              <FiFolder className="text-cyan-300 text-5xl" />

              <div className="flex gap-5 text-2xl text-slate-300">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition"
                >
                  <FaGithub />
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition"
                >
                  <FiExternalLink />
                </a>

              </div>

            </div>

            {/* TITLE */}
            <h3 className="text-3xl font-bold mb-6 hover:text-cyan-300 transition">

              {project.title}

            </h3>

            {/* DESCRIPTION */}
            <p className="text-slate-400 leading-8 mb-10">

              {project.description}

            </p>

          </div>

          {/* TECH STACK */}
          <div className="flex flex-wrap gap-4 text-cyan-300 font-mono">

            {project.tech.map((tech, i) => (
              <p key={i}>{tech}</p>
            ))}

          </div>

        </div>

      ))}

    </div>

    {/* BUTTON */}
    <div className="flex justify-center mt-20">

      <button
        className="
          border
          border-cyan-300
          text-cyan-300
          px-10
          py-4
          rounded-lg
          hover:bg-cyan-300
          hover:text-black
          transition
        "
      >
        Show More
      </button>

    </div>

  </div>

</section>

</section>

{/* CERTIFICATES */}
<section id="certificates" className="py-32">

  <div className="max-w-6xl mx-auto px-8">

    <h2 className="text-5xl font-bold mb-24">
      <span className="text-cyan-300">04.</span> Certificates
    </h2>

    <div className="space-y-40">

      {[
        {
          title: "Java Certification",
          description:
            "Successfully completed Java certification covering core Java concepts, OOP principles and problem solving.",
          image: "/images/java.png",
          pdf: "https://drive.google.com/file/d/1ZVtgfNpdS_umuGYtR2mVfTGSsR9nIM-2/view?usp=drive_link"

        },

        {
          title: "AI Certification",
          description:
            "Completed an Artificial Intelligence certification focusing on AI fundamentals and modern AI technologies.",
          image: "/images/Ai.jpg",
          pdf: "https://drive.google.com/file/d/11gmuQPVv64dTv4UH5QFDsK1uEREoZaGl/view?usp=drive_link",
        },

        {
          title: "ML Workshop Certification",
          description:
           "Completed a 5-day hands-on Machine Learning workshop covering core concepts, algorithms, and practical implementations.",
          image: "/images/MLworkshop.jpg",
          pdf: "https://drive.google.com/file/d/1BZ_Mr7WaCgzaoivt1JJ4Q7p9I4958viP/view?usp=drive_link",
        },

      ].map((certificate, index) => (

        <div
          key={index}
          className={`
            grid md:grid-cols-2 gap-16 items-center
            ${index % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""}
          `}
        >

          {/* CERTIFICATE IMAGE */}
          <div>

            <a
              href={certificate.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >

              <img
                src={certificate.image}
                alt={certificate.title}
                className="
                  rounded-xl
                  hover:scale-105
                  transition
                  duration-300
                  shadow-2xl
                  cursor-pointer
                "
              />

            </a>

          </div>

          {/* CERTIFICATE CONTENT */}
          <div
            className={`
              ${index % 2 !== 0 ? "md:text-right" : ""}
            `}
          >

            <p className="text-cyan-300 font-mono mb-3">
              Featured Certificate
            </p>

            <h3 className="text-4xl font-bold mb-6">
              {certificate.title}
            </h3>

            <div className="bg-[#112240] p-8 rounded-xl shadow-xl">

              <p className="text-slate-400 text-lg leading-9">
                {certificate.description}
              </p>

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>

</section>

      {/* CONTACT */}
      <section id="contact" className="py-40 text-center">

        <div className="max-w-3xl mx-auto px-8">

          <p className="text-cyan-300 text-xl mb-5">
            05. What's Next?
          </p>

          <h2 className="text-7xl font-bold mb-10">
            Get In Touch
          </h2>

          <p className="text-slate-400 text-xl leading-10 mb-12">
            I’m currently looking for opportunities in fullstack,
            ML, and Software Development.
            Feel free to contact me anytime.
          </p>

          <a
  href="mailto:ettarisandhya@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-block
    border border-cyan-300
    text-cyan-300
    px-8 py-4
    rounded-lg
    hover:bg-cyan-300
    hover:text-black
    transition
  "
>
  Mail Me
</a>
        </div>

      </section>

    </main>
  );
}