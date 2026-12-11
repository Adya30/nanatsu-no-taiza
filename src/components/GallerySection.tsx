"use client";

import { useState } from "react";

type GalleryItem = {
  title: string;
  arc: string;
  src: string;
  span: string;
  bgGradient: string;
};

export default function GallerySection() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const galleryItems = [
    { title: "Meliodas Demon Clan Awakening", arc: "Liones Infiltration Arc", src: "https://i.pinimg.com/736x/72/dc/38/72dc38c34325d13c93ec52a1190c6a7d.jpg", span: "col-span-2 row-span-2", bgGradient: "from-purple-900 to-zinc-900" },
    { title: "Escanor: Cruel Sun Unleashed", arc: "Defending Liones Arc", src: "https://i.pinimg.com/1200x/2c/c0/45/2cc04513409a803f198529b3520df464.jpg", span: "", bgGradient: "from-amber-700 to-yellow-900" },
    { title: "Boar Hat Tavern on Hawk Mama", arc: "Britannia Journey", src: "https://i.pinimg.com/1200x/db/a0/91/dba091fc7b2b1f8af1bb76e7a54b58c1.jpg", span: "row-span-2", bgGradient: "from-emerald-800 to-green-950" },
    { title: "Ban & Meliodas Arm Wrestling Reunion", arc: "Baste Dungeon Arc", src: "https://i.pinimg.com/1200x/5e/3b/50/5e3b50eb4e367c20b72d4c5423c8c82b.jpg", span: "", bgGradient: "from-red-900 to-rose-950" },
    { title: "Great Holy Knight Zaratras & Dreyfus", arc: "Conspiracy of Liones", src: "https://i.pinimg.com/736x/62/17/7d/62177dee99719b2dc8aae6d0ea54a9db.jpg", span: "row-span-2", bgGradient: "from-blue-900 to-slate-900" },
    { title: "King vs Helbram: Fairy King Conflict", arc: "Kingdom Infiltration", src: "https://i.pinimg.com/1200x/c4/69/7c/c4697c0334bc2fe78515b40be8cc5cad.jpg", span: "col-span-2", bgGradient: "from-teal-900 to-cyan-950" },
    { title: "Diane: Giant's Pride", arc: "Giant Clan", src: "https://i.pinimg.com/736x/a1/28/4c/a1284cc6704f623dd5a95f8508eeac05.jpg", span: "", bgGradient: "from-orange-700 to-amber-950" },
    { title: "Gowther: The Doll Mage", arc: "Doll's Heart", src: "https://i.pinimg.com/1200x/52/b6/82/52b68268af664e579ad25daf9f5df96f.jpg", span: "col-span-2", bgGradient: "from-pink-800 to-purple-950" },
    { title: "Merlin: Sorceress of Britannia", arc: "Infinity Magic", src: "https://i.pinimg.com/1200x/3e/2d/38/3e2d382bf8964cc4db388a6a179a2041.jpg", span: "", bgGradient: "from-indigo-800 to-zinc-950" },
  ];

  return (
    <section id="gallery" className="w-full py-20 px-3 sm:px-6 lg:px-8 bg-[#f7e8d3]/60 scroll-mt-20">
      <div className="max-w-[1600px] mx-auto space-y-10">
        <div className="text-center space-y-3">
          <h2 className="font-title font-black text-3xl sm:text-4xl lg:text-5xl text-zinc-950 tracking-tight">
            Britannia Gallery
          </h2>
          <div className="w-24 h-1 bg-[#780000] mx-auto rounded-full" />
        </div>

        <div className="w-full aspect-square sm:aspect-[4/3] lg:aspect-[16/10] grid grid-cols-4 grid-rows-4 grid-flow-dense gap-2 sm:gap-3 lg:gap-4">
          {galleryItems.map((item) => (
            <button
              key={item.title}
              onClick={() => setSelected(item)}
              aria-label={item.title}
              className={`group relative min-w-0 min-h-0 overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.bgGradient} cursor-pointer ${item.span}`}
            >
              {item.src && (
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors flex items-end">
                <p className="p-2 sm:p-4 text-left font-serif font-bold text-[10px] sm:text-sm leading-snug text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className={`relative w-full max-w-3xl aspect-video rounded-xl overflow-hidden bg-gradient-to-br ${selected.bgGradient}`}
            onClick={(e) => e.stopPropagation()}
          >
            {selected.src && (
              <img
                src={selected.src}
                alt={selected.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="absolute inset-0 w-full h-full object-contain"
              />
            )}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-xs text-amber-300/90 font-serif">{selected.arc}</p>
              <h3 className="font-title font-bold text-lg text-white">{selected.title}</h3>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white text-lg hover:bg-[#780000] transition-colors cursor-pointer"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}