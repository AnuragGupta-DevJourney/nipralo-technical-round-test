import React from "react";

function Project() {
  const projectResources = [
    {
      title: "Password Manager Vault",
      descritpion:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit expedita iusto dicta aliquam numquam illum officiis qui, praesentium vitae magni placeat nam similique accusantium ex beatae? Error et provident beatae!",
      thumbnailImageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpPkm3Hhfm2fa7zZFgK0HQrD8yvwSBmnm_Gw&s",
      liveLink: "#",
      githubLink: "#",
    },
    {
      title: "Password Manager Vault",
      descritpion:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit expedita iusto dicta aliquam numquam illum officiis qui, praesentium vitae magni placeat nam similique accusantium ex beatae? Error et provident beatae!",
      thumbnailImageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpPkm3Hhfm2fa7zZFgK0HQrD8yvwSBmnm_Gw&s",
      liveLink: "#",
      githubLink: "#",
    },
    {
      title: "Password Manager Vault",
      descritpion:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit expedita iusto dicta aliquam numquam illum officiis qui, praesentium vitae magni placeat nam similique accusantium ex beatae? Error et provident beatae!",
      thumbnailImageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpPkm3Hhfm2fa7zZFgK0HQrD8yvwSBmnm_Gw&s",
      liveLink: "#",
      githubLink: "#",
    },
    {
      title: "Password Manager Vault",
      descritpion:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit expedita iusto dicta aliquam numquam illum officiis qui, praesentium vitae magni placeat nam similique accusantium ex beatae? Error et provident beatae!",
      thumbnailImageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpPkm3Hhfm2fa7zZFgK0HQrD8yvwSBmnm_Gw&s",
      liveLink: "#",
      githubLink: "#",
    },
  ];

  return (
    <section id="project" className="container mx-auto">
      <h4 className="text-4xl font-bold border-b-2 mb-3 w-fit border-b-blue-500">
        Projects 
      </h4>
      <div className="flex justify-center md:justify-between flex-wrap gap-6">
        {projectResources?.map((project, i) => {
          const {
            title,
            descritpion,
            thumbnailImageUrl,
            githubLink,
            liveLink,
          } = project;
          return (
            <div
              key={i}
              className="lg:w-[350px] md:w-[340px] rounded-md shadow-slate-300 bg-slate-900 shadow-md p-2"
            >
              {/* image */}
              <div>
                <img
                  className="w-full h-full rounded-md"
                  src={thumbnailImageUrl}
                  alt={title}
                />
              </div>
              <div className="py-2">
                <h4 className="font-semibold text-blue-400 text-xl">{title}</h4>
                <p className="line-clamp-3">{descritpion}</p>
                <div className="flex gap-3 justify-end py-2">
                  <a
                    href={githubLink}
                    className="text-blue-600 border-blue-500 font-semibold px-4  py-1 border rounded-lg cursor-pointer"
                  >
                    Github Link
                  </a>
                  <a
                    href={liveLink}
                    className="text-white bg-blue-500 font-semibold px-4  py-1 border border-blue-500 rounded-lg cursor-pointer"
                  >
                    Live Link
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Project;
