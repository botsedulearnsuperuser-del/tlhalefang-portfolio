import { certificates } from "@/data";

const Gallery = () => {
  return (
    <section className="pt-40 pb-10">
      <h1 className="heading">
        My <span className="text-emerald-400">gallery</span>
      </h1>
      <p className="text-white-200 text-center mt-5 md:text-lg text-sm max-w-2xl mx-auto">
        Courses and certifications I have completed. This gallery keeps growing
        as I earn more.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 mt-16">
        {certificates.map((item, index) => {
          // A lone last card fills the row on desktop instead of leaving a gap.
          const isWide =
            certificates.length % 2 === 1 && index === certificates.length - 1;

          return (
          <div
            key={item.id}
            className={`group relative flex flex-col ${
              isWide ? "md:col-span-2 md:flex-row" : ""
            } rounded-3xl border border-white/[0.1] bg-black-200 overflow-hidden transition-colors duration-300 hover:border-emerald-400/50`}
          >
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden bg-white ${
                isWide ? "md:w-1/2" : ""
              }`}
            >
              <img
                src={item.img}
                alt={`${item.title} certificate from ${item.issuer}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-100/60 via-transparent to-transparent" />
            </div>

            <div
              className={`flex flex-col p-6 ${
                isWide ? "md:w-1/2 md:justify-center md:p-10" : ""
              }`}
            >
              <h2 className="font-bold lg:text-2xl md:text-xl text-base">
                {item.title}
              </h2>

              <p
                className="lg:text-base font-light text-sm mt-2"
                style={{ color: "#BEC1DD" }}
              >
                {item.des}
              </p>

              {item.skills && (
                <ul className="flex flex-wrap gap-1.5 mt-4">
                  {item.skills.map((skill: string) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] leading-tight text-white-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mt-6">
                <p className="text-sm text-white-200">
                  {item.issuer} · {item.date}
                </p>
                <p className="text-xs text-emerald-400 text-right break-all">
                  ID {item.credentialId}
                </p>
              </div>

              {item.verify && (
                <a
                  href={item.verify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-emerald-400 hover:underline"
                >
                  Verify credential ↗
                </a>
              )}
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
};

export default Gallery;
