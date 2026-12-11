export default function AboutSection() {
  const images = {
    main: "/about1.jfif",
    top: "/about2.jfif",
    bottom: "/about3.jfif",
  };

  const sins = [
    "Wrath",
    "Greed",
    "Sloth",
    "Envy",
    "Lust",
    "Gluttony",
    "Pride",
  ];

  return (
    <section
      id="about"
      className="w-full py-20 px-6 sm:px-10 lg:px-16 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div className="space-y-6 order-2 lg:order-1">
          <p className="font-serif font-bold text-sm text-[#780000]">
            About
          </p>

          <h2 className="font-title font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-zinc-950">
            Seven sins,
            <br />
            one bond.
          </h2>

          <div className="w-20 h-1 bg-[#780000] rounded-full" />

          <p className="max-w-md text-zinc-700 text-base leading-relaxed">
            The most feared knights in the Kingdom of Liones. Seven criminals
            marked with beast tattoos, united to protect Britannia.
          </p>

          <ul className="flex flex-wrap gap-2 pt-2">
            {sins.map((sin) => (
              <li
                key={sin}
                className="px-3.5 py-1.5 rounded-full border border-[#780000]/30 bg-[#fff9f0] text-sm font-serif font-semibold text-[#780000] hover:bg-[#780000] hover:text-white transition-colors"
              >
                {sin}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative order-1 lg:order-2 mx-auto w-full max-w-md lg:max-w-none h-[420px] sm:h-[500px]">
          <div className="absolute top-6 right-0 w-[72%] h-[78%] rounded-[2rem] border-2 border-[#780000]/40" />

          <div className="absolute top-0 right-6 w-[68%] h-[76%] rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#780000] to-zinc-900 shadow-xl">
            <img
              src={images.main}
              alt="The Seven Deadly Sins"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute bottom-0 left-0 w-[46%] h-[44%] rounded-2xl overflow-hidden bg-gradient-to-br from-amber-600 to-red-800 border-4 border-white shadow-xl">
            <img
              src={images.bottom}
              alt="Elizabeth Liones"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute bottom-6 right-0 w-[34%] h-[30%] rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-700 to-zinc-950 border-4 border-white shadow-xl">
            <img
              src={images.top}
              alt="Meliodas"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}