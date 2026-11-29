import { experience } from "@/data";

const Experience = () => {
  return (
    <section className="pt-20 pb-10">
      <h1 className="heading">
        My <span className="text-emerald-400">journey</span>
      </h1>
      <p className="text-white-200 text-center mt-5 md:text-lg text-sm max-w-2xl mx-auto">
        Hackathons, hackathon wins, exchanges and internships that built me as a
        developer and a security engineer. More is added as I go.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 mt-16">
        {experience.map((item) => (
          <div
            key={item.id}
            className="group relative flex flex-col md:flex-row rounded-3xl border border-white/[0.1] bg-black-200 overflow-hidden transition-colors duration-300 hover:border-emerald-400/50"
          >
            <div className="relative h-56 sm:h-64 md:h-auto md:w-2/5 w-full shrink-0 p-3">
              <div className="h-full w-full overflow-hidden rounded-2xl bg-black-200">
                <img
                  src={item.img}
                  alt={`${item.title} - ${item.place}`}
                  className={`h-full w-full object-cover ${
                    item.imgPosition ?? "object-center"
                  } transition-transform duration-500 group-hover:scale-105`}
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-8 md:justify-center">
              <h2 className="font-bold lg:text-2xl md:text-xl text-base">
                {item.title}
              </h2>

              <p
                className="lg:text-base font-light text-sm mt-2"
                style={{ color: "#BEC1DD" }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between gap-4 mt-6">
                <p className="text-sm text-white-200">{item.place}</p>
                <p className="text-sm text-emerald-400 text-right">
                  {item.badge}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
