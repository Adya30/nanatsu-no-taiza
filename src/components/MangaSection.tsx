"use client";

type CoverItem = {
  src: string;
  alt: string;
  bgGradient: string;
};

export default function MangaSection() {
  const covers: CoverItem[] = [
    { src: "https://i.pinimg.com/736x/83/c2/41/83c241e3be28c7848f6e9b6e6b3f178c.jpg", alt: "Manga volume cover", bgGradient: "from-zinc-700 to-zinc-950" },
    { src: "https://i.pinimg.com/736x/a3/80/40/a38040b821aa0bb29b4d3b6193df9535.jpg", alt: "Manga volume cover", bgGradient: "from-amber-600 to-red-800" },
    { src: "https://i.pinimg.com/736x/75/fc/50/75fc5006e476e30950bca8952012a266.jpg", alt: "Manga volume cover", bgGradient: "from-[#780000] to-zinc-900" },
  ];

  const stats = [
    { value: "41", label: "Volumes" },
    { value: "346", label: "Chapters" },
    { value: "37M+", label: "Copies in print" },
  ];

  const arcs = [
    { title: "Kingdom Infiltration", volumes: "Vol. 1–13" },
    { title: "Ten Commandments Saga", volumes: "Vol. 14–24" },
    { title: "Holy War & Ancient Curse", volumes: "Vol. 25–35" },
    { title: "Demon King Climax", volumes: "Vol. 36–41" },
  ];

  return (
    <section id="manga" className="w-full py-20 px-6 sm:px-10 lg:px-16 bg-[#f7e8d3]/60 scroll-mt-20">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div className="relative mx-auto w-full max-w-sm h-[380px] sm:h-[460px]">
            <div className="absolute top-6 left-0 w-[52%] aspect-[2/3] -rotate-6 rounded-xl overflow-hidden shadow-xl border-4 border-white">
              <Cover item={covers[0]} />
            </div>
            <div className="absolute top-0 right-0 w-[52%] aspect-[2/3] rotate-6 rounded-xl overflow-hidden shadow-xl border-4 border-white">
              <Cover item={covers[1]} />
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[56%] aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border-4 border-white">
              <Cover item={covers[2]} />
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-title font-black text-4xl sm:text-5xl leading-[1.05] text-zinc-950">
                The Manga
              </h2>
              <div className="w-20 h-1 bg-[#780000] rounded-full" />
              <p className="max-w-md text-zinc-700 text-base leading-relaxed">
                Written and illustrated by Nakaba Suzuki, from a tavern encounter to the war of gods.
              </p>
            </div>

            <div className="flex gap-8 sm:gap-12">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif font-black text-3xl sm:text-4xl text-[#780000] leading-none">
                    {stat.value}
                  </p>
                  <p className="text-xs text-zinc-600 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>

            <ul className="divide-y divide-amber-900/15 border-y border-amber-900/15">
              {arcs.map((arc) => (
                <li
                  key={arc.title}
                  className="group flex items-center justify-between py-3.5 cursor-pointer"
                >
                  <span className="font-serif font-bold text-zinc-950 group-hover:text-[#780000] transition-colors">
                    {arc.title}
                  </span>
                  <span className="text-sm text-zinc-500">{arc.volumes}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#780000] to-[#550000] text-white rounded-3xl px-6 py-7 sm:px-10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div>
            <p className="text-xs font-serif text-amber-300">The sequel</p>
            <h3 className="font-title font-black text-2xl sm:text-3xl tracking-tight">
              Four Knights of the Apocalypse
            </h3>
          </div>
          <button
            type="button"
            className="shrink-0 bg-[#037525] hover:bg-[#02601e] active:scale-95 text-white font-serif font-bold text-sm px-7 py-3 rounded-xl shadow-lg transition cursor-pointer"
          >
            Read sequel
          </button>
        </div>
      </div>
    </section>
  );
}

function Cover({ item }: { item: CoverItem }) {
  return (
    <div className={`relative w-full h-full bg-gradient-to-br ${item.bgGradient}`}>
      {item.src && (
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </div>
  );
}