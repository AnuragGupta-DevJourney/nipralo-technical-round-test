import React from "react";

function Services() {
  const servicesResources = [
    {
      serviceName: "Frontend Developmet",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis nam aspernatur, ex recusandae ab, excepturi quia ad suscipit blanditiis minima rerum asperiores labore laudantium itaque quo omnis. Quos, accusamus laboriosam.",
      startingPrice: 999,
    },
    {
      serviceName: "Backend Developmet",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis nam aspernatur, ex recusandae ab, excepturi quia ad suscipit blanditiis minima rerum asperiores labore laudantium itaque quo omnis. Quos, accusamus laboriosam.",
      startingPrice: 999,
    },
    {
      serviceName: "MERN Stack Developmet",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis nam aspernatur, ex recusandae ab, excepturi quia ad suscipit blanditiis minima rerum asperiores labore laudantium itaque quo omnis. Quos, accusamus laboriosam.",
      startingPrice: 999,
    },
    {
      serviceName: "Full Stack Developmet",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis nam aspernatur, ex recusandae ab, excepturi quia ad suscipit blanditiis minima rerum asperiores labore laudantium itaque quo omnis. Quos, accusamus laboriosam.",
      startingPrice: 1999,
    },
    {
      serviceName: "Graphic Desiging",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis nam aspernatur, ex recusandae ab, excepturi quia ad suscipit blanditiis minima rerum asperiores labore laudantium itaque quo omnis. Quos, accusamus laboriosam.",
      startingPrice: 499,
    },
  ];

  return (
    <section id="services" className="container mx-auto">
      <h4 className="text-4xl font-bold border-b-2 w-fit border-b-blue-500">
        Our Services
      </h4>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1 ">
        {servicesResources?.map((service,i) => {
            const {serviceName,description,startingPrice} = service
          return (
            <div key={i} className="p-2 rounded-md bg-slate-900">
              <h5 className="text-blue-500 text-2xl font-semibold pb-2">   
               {i+1}.  {serviceName} </h5>
              <p>
                {description}
              </p>
              <div className="flex justify-end">
                <button className="bg-blue-600 text-white font-medium px-6 py-1 rounded-2xl" >₹{startingPrice}</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
