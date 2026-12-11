"use client";

type Season = {
  label: string;
  title: string;
  year: string;
  src: string;
  bgGradient: string;
};

export default function AnimeSection() {
  const seasons: Season[] = [
    { label: "Season 1", title: "The Seven Deadly Sins", year: "2014–2015", src: "https://i.pinimg.com/1200x/71/4b/3e/714b3e68b7885ffd2ad0e900056542f2.jpg", bgGradient: "from-purple-900 to-zinc-900" },
    { label: "Season 2", title: "Revival of the Commandments", year: "2018", src: "https://i.pinimg.com/1200x/6b/e4/96/6be4960ffb7fe4aed2afb5e7c842d13c.jpg", bgGradient: "from-red-900 to-rose-950" },
    { label: "Season 3", title: "Wrath of the Gods", year: "2019–2020", src: "https://i.pinimg.com/736x/90/d3/88/90d38828a8aa26fca7921cd215901b94.jpg", bgGradient: "from-amber-700 to-yellow-900" },
    { label: "Season 4", title: "Dragon's Judgement", year: "2021", src: "https://i.pinimg.com/1200x/c0/3b/2b/c03b2ba85ab9a32fde3373262468c2b4.jpg", bgGradient: "from-blue-900 to-slate-900" },
  ];

  const movies = [
    { title: "Prisoners of the Sky", year: "2018" },
    { title: "Cursed by Light", year: "2021" },
    { title: "Grudge of Edinburgh", year: "2022–2023" },
  ];

  return (
    <section id="anime" className="w-full py-20 px-6 sm:px-10 lg:px-16 scroll-mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="font-title font-black text-4xl sm:text-5xl leading-[1.05] text-zinc-950">
              The Anime
            </h2>
            <div className="w-20 h-1 bg-[#780000] rounded-full" />
            <p className="max-w-md text-zinc-700 text-base leading-relaxed">
              Four seasons and three films, scored by Hiroyuki Sawano.
            </p>
          </div>

          <ul className="divide-y divide-amber-900/15 border-y border-amber-900/15">
            {seasons.map((s) => (
              <li
                key={s.label}
                className="group flex items-center justify-between gap-4 py-3.5 cursor-pointer"
              >
                <div>
                  <p className="text-xs font-serif font-bold text-[#780000]">{s.label}</p>
                  <p className="font-serif font-bold text-zinc-950 group-hover:text-[#780000] transition-colors">
                    {s.title}
                  </p>
                </div>
                <span className="text-sm text-zinc-500 shrink-0">{s.year}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <p className="font-serif font-bold text-sm text-zinc-950">Films</p>
            <ul className="flex flex-wrap gap-2">
              {movies.map((m) => (
                <li
                  key={m.title}
                  className="px-3.5 py-1.5 rounded-full border border-[#780000]/30 bg-[#fff9f0] text-sm font-serif font-semibold text-[#780000]"
                >
                  {m.title} <span className="text-zinc-500 font-normal">· {m.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-md mx-auto lg:max-w-none">
          <div className="space-y-3 sm:space-y-4">
            <Poster item={seasons[0]} />
            <Poster item={seasons[2]} />
          </div>
          <div className="space-y-3 sm:space-y-4 pt-8 sm:pt-12">
            <Poster item={seasons[1]} />
            <Poster item={seasons[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Poster({ item }: { item: Season }) {
  return (
    <div
      className={`group relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-gradient-to-br ${item.bgGradient} shadow-lg`}
    >
      {item.src && (
        <img
          src={item.src}
          alt={`${item.label}: ${item.title}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )}
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 to-transparent">
        <p className="font-serif font-bold text-xs sm:text-sm text-white">{item.label}</p>
      </div>
    </div>
  );
}