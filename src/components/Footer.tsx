import Image from "next/image";
import Link from "next/link";

const navigate = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
];

const discover = [
  { label: "Events", href: "#events" },
  { label: "Manga", href: "#manga" },
  { label: "Anime", href: "#anime" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com",
    path: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#780000] text-white relative z-20 shadow-2xl">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 pt-12 sm:pt-14 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-x-6 sm:gap-x-8 gap-y-10 pb-10 sm:pb-12 border-b border-white/15">
          <div className="col-span-2 sm:col-span-3 lg:col-span-5 space-y-5 text-center sm:text-left">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="The Seven Deadly Sins"
                width={160}
                height={55}
                className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-200"
              />
            </Link>
            <p className="text-sm text-amber-200/90 italic font-serif max-w-sm mx-auto sm:mx-0 leading-relaxed">
              &quot;No matter what lies you tell, you can&apos;t fool your own heart.&quot;
            </p>
            <Image
              src="/playmusic.png"
              alt="Dragon Crest"
              width={44}
              height={44}
              className="w-10 h-10 object-contain invert opacity-90 hover:opacity-100 hover:rotate-12 transition-all duration-300 mx-auto sm:mx-0"
            />
          </div>

          <div className="min-w-0 lg:col-span-2">
            <h3 className="font-display font-bold text-base text-amber-300 mb-4">Navigate</h3>
            <ul className="space-y-3 text-sm">
              {navigate.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/90 hover:text-amber-300 transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <h3 className="font-display font-bold text-base text-amber-300 mb-4">Discover</h3>
            <ul className="space-y-3 text-sm">
              {discover.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/90 hover:text-amber-300 transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 min-w-0 sm:col-span-1 lg:col-span-3">
            <h3 className="font-display font-bold text-base text-amber-300 mb-4 text-center sm:text-left">
              Connect
            </h3>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm sm:flex-col sm:items-start sm:justify-start sm:gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-white/90 hover:text-amber-300 transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" clipRule="evenodd" d={s.path} />
                    </svg>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-white/80 text-center sm:text-left">
          <p>
            © 2026 Nanatsu no Taizai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}