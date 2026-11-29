import { projects } from "@/data";
import { techIcons, UbuntuIcon } from "./ui/TechIcons";

const Gallery = () => {
  return (
    <section className="pt-40 pb-10">
      <h1 className="heading">
        My{" "}
        <span className="text-emerald-400">gallery</span>
      </h1>
      <p className="text-white-200 text-center mt-5 md:text-lg text-sm">
        A closer look at the work, projects and case studies I have built.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        {projects.map((item) => (
          <a
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col rounded-3xl border border-white/[0.1] bg-black-200 overflow-hidden transition-colors duration-300 hover:border-emerald-400/50"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-100 via-black-100/20 to-transparent" />
            </div>

            <div className="flex flex-col p-6">
              <h2 className="font-bold lg:text-2xl md:text-xl text-base">
                {item.title}
              </h2>

              <p
                className="lg:text-base font-light text-sm mt-2"
                style={{ color: "#BEC1DD" }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between mt-6">
                <div className="flex items-center">
                  {techIcons.map((Icon, index) => (
                    <div
                      key={index}
                      className="border border-white/[.2] rounded-full bg-black text-white lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <Icon className="lg:w-6 lg:h-6 w-5 h-5" />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center items-center">
                  <UbuntuIcon className="me-2 lg:w-6 lg:h-6 w-5 h-5" />
                  <p className="flex lg:text-base text-sm text-emerald-400">
                    View project
                  </p>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
