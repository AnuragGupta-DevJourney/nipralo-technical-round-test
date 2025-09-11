import React from "react";

function Testimonials() {
  const testimonialResources = [
    {
      personImageurl:
        "https://media.istockphoto.com/id/2151669184/vector/vector-flat-illustration-in-grayscale-avatar-user-profile-person-icon-gender-neutral.jpg?s=612x612&w=0&k=20&c=UEa7oHoOL30ynvmJzSCIPrwwopJdfqzBs0q69ezQoM8=",
      location: "Shahad,Kalyn.",
      name: "Anurag Gupta",
      review:
        " Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo repellendus dolorum repellat ipsam tenetur quasi cupiditate earumconsectetur minima ex! Quas adipisci tenetur natus deleniti endis. Suscipit placeat eligendi praesentium!",
    },
    {
      personImageurl:
        "https://media.istockphoto.com/id/2151669184/vector/vector-flat-illustration-in-grayscale-avatar-user-profile-person-icon-gender-neutral.jpg?s=612x612&w=0&k=20&c=UEa7oHoOL30ynvmJzSCIPrwwopJdfqzBs0q69ezQoM8=",
      location: "Shahad,Kalyn.",
      name: "Ram Shau",
      review:
        " Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo repellendus dolorum repellat ipsam tenetur quasi cupiditate earumconsectetur minima ex! Quas adipisci tenetur natus deleniti endis. Suscipit placeat eligendi praesentium!",
    },
    {
      personImageurl:
        "https://media.istockphoto.com/id/2151669184/vector/vector-flat-illustration-in-grayscale-avatar-user-profile-person-icon-gender-neutral.jpg?s=612x612&w=0&k=20&c=UEa7oHoOL30ynvmJzSCIPrwwopJdfqzBs0q69ezQoM8=",
      location: "Shahad,Kalyn.",
      name: "Habib khan",
      review:
        " Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo repellendus dolorum repellat ipsam tenetur quasi cupiditate earumconsectetur minima ex! Quas adipisci tenetur natus deleniti endis. Suscipit placeat eligendi praesentium!",
    },
    {
      personImageurl:
        "https://media.istockphoto.com/id/2151669184/vector/vector-flat-illustration-in-grayscale-avatar-user-profile-person-icon-gender-neutral.jpg?s=612x612&w=0&k=20&c=UEa7oHoOL30ynvmJzSCIPrwwopJdfqzBs0q69ezQoM8=",
      location: "Shahad,Kalyn.",
      name: "Anurag Gupta",
      review:
        " Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo repellendus dolorum repellat ipsam tenetur quasi cupiditate earumconsectetur minima ex! Quas adipisci tenetur natus deleniti endis. Suscipit placeat eligendi praesentium!",
    },
    {
      personImageurl:
        "https://media.istockphoto.com/id/2151669184/vector/vector-flat-illustration-in-grayscale-avatar-user-profile-person-icon-gender-neutral.jpg?s=612x612&w=0&k=20&c=UEa7oHoOL30ynvmJzSCIPrwwopJdfqzBs0q69ezQoM8=",
      location: "Shahad,Kalyn.",
      name: "Anurag Gupta",
      review:
        " Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo repellendus dolorum repellat ipsam tenetur quasi cupiditate earumconsectetur minima ex! Quas adipisci tenetur natus deleniti endis. Suscipit placeat eligendi praesentium!",
    },
  ];

  return (
    <>
      <section id="testimonials" className="py-16 container mx-auto">
        <h4 className="text-4xl font-bold border-b-2 w-fit mb-3 border-b-blue-500">
          Our Patners Testimonials
        </h4>

        <div className="xl:grid-cols-4 md:grid-cols-3 grid gap-6 max-md:grid-cols-2 max-sm:grid-cols-1">
          {testimonialResources?.map((test, i) => {
            const { personImageurl, name, review, location } = test;
            return (
              <div key={i} className="p-2 shadow-white shadow rounded-lg">
                <div className="flex items-center gap-2">
                  {/* avatar section */}
                  <div className="w-16 h-16 overflow-hidden">
                    <img
                      className="w-full h-full rounded-full"
                      src={personImageurl}
                      alt={name}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-xl"> {name} </span>
                    <span className="text-sm text-slate-300 text-right italic">
                      {location}
                    </span>
                  </div>
                </div>
                <p className="line-clamp-3 my-2 text-slate-50">{review}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Testimonials;
