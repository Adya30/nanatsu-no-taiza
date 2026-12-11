"use client";

export default function EventsSection() {
  const events = [
    {
      month: "Oct",
      day: "28",
      year: "2026",
      title: "Britannia Royal Festival & Cosplay Gala",
      location: "Liones Grand Arena",
      status: "Registration open",
      statusColor: "bg-emerald-600 text-white",
      src: "https://i.pinimg.com/1200x/94/e3/09/94e309a039d2cf1e61fd31bebb041d80.jpg",
      bgGradient: "from-purple-900 to-zinc-900",
    },
    {
      month: "Nov",
      day: "15",
      year: "2026",
      title: "Nakaba Suzuki Exhibition & Artbook Launch",
      location: "Tokyo Anime Center",
      status: "VIP tickets available",
      statusColor: "bg-amber-600 text-white",
      src: "https://i.pinimg.com/1200x/6d/39/ea/6d39ea699a8741c923a879f5f450491a.jpg",
      bgGradient: "from-amber-700 to-yellow-900",
    },
    {
      month: "Dec",
      day: "05",
      year: "2026",
      title: "Grand Cross Global Championship",
      location: "Worldwide Esports Circuit",
      status: "Upcoming",
      statusColor: "bg-[#780000] text-white",
      src: "https://i.pinimg.com/1200x/dd/0f/9f/dd0f9fadb72c04a54f759cce11ad249d.jpg",
      bgGradient: "from-red-900 to-rose-950",
    },
  ];

  return (
    <section id="events" className="w-full py-20 px-6 sm:px-10 lg:px-16 scroll-mt-20">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-title font-black text-3xl sm:text-4xl lg:text-5xl text-zinc-950 tracking-tight">
            Upcoming Events
          </h2>
          <div className="w-24 h-1 bg-[#780000] mx-auto rounded-full" />
        </div>

        <div className="space-y-8">
          {events.map((ev, idx) => (
            <article
              key={ev.title}
              className={`group grid grid-cols-1 md:grid-cols-2 gap-0 bg-[#fff9f0] border border-amber-900/15 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow ${
                idx % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div
                className={`relative h-56 sm:h-72 md:h-auto md:min-h-[300px] bg-gradient-to-br ${ev.bgGradient} overflow-hidden`}
              >
                {ev.src && (
                  <img
                    src={ev.src}
                    alt={ev.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                <div className="absolute top-4 left-4 bg-[#780000] text-white rounded-2xl px-4 py-2.5 text-center shadow-lg">
                  <p className="font-serif font-bold text-xs leading-none">{ev.month}</p>
                  <p className="font-serif font-black text-3xl leading-none mt-1">{ev.day}</p>
                  <p className="text-[10px] text-white/70 leading-none mt-1">{ev.year}</p>
                </div>
              </div>

              <div className="p-6 sm:p-10 flex flex-col justify-center items-start gap-4">
                <span
                  className={`text-xs font-serif font-bold px-3 py-1 rounded-full ${ev.statusColor}`}
                >
                  {ev.status}
                </span>

                <h3 className="font-title font-black text-2xl sm:text-3xl leading-tight text-zinc-950 group-hover:text-[#780000] transition-colors">
                  {ev.title}
                </h3>

                <p className="text-sm text-zinc-600">{ev.location}</p>

                <button
                  type="button"
                  className="mt-2 bg-[#037525] hover:bg-[#02601e] active:scale-95 text-white font-serif font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-all duration-200 cursor-pointer"
                >
                  View details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}