
 export default function Projects() {
  const projectList = [
    {
      title: "Social-Media-Website",
      tech: "HTML, CSS, JavaScript",
      description: "Built a responsive online store with product filtering, cart, and checkout.",
      link: "#",
    },
    {
      title: "Bank-Management-System",
      tech: "React, Node.js, Express, MongoDB",
      description: "Built a responsive online store with product filtering, cart, and checkout.",
      link: "#",
    },
    {
      title: "Student Management System",
      tech: "Java, Spring Boot, Hibernate, MySQL",
      description: "Admin can manage students, courses, and results through a secured dashboard.",
      link: "#",
    },
    {
      title: "Personal Portfolio",
      tech: "HTML, CSS, JavaScript",
      description: "A simple portfolio website to showcase my skills and contact info.",
      link: "#",
    },
    {
      title: "Home Made Sketch Management System",
      tech: "HTML,CSS,PHP",
      description: "Users can register, log in, write and manage blog posts.",
      link: "#",
    },
    {
      title: "Question-Bank-Generator",
      tech: "HTML,CSS,PHP",
      description: " A web app for staff to create, manage, and download question papers based on subject, difficulty, and marks.",
      link: "#",
    }
  ];

  return (
    <section id="projects" className="bg-gray-900 text-white py-16 px-6 md:px-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-green-400">
        My Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectList.map((project, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
            <p className="text-sm text-gray-400 mb-2"><strong>Tech:</strong> {project.tech}</p>
            <p className="text-gray-300 mb-4">{project.description}</p>
            <a
              href={project.link}
              className="inline-block mt-auto px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              View Code
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
