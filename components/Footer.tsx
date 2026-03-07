"use client";

import Link from "next/link";

export default function Footer({ id }: { id: string }) {
    const embadedMapSrc = "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d17606.311074922!2d90.38578619829401!3d23.84062351720259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sbn!2sbd!4v1772562193772!5m2!1sbn!2sbd";
  return (
    <footer id={id} className="border-t border-black/10 bg-gradient-to-b from-white to-slate-100 text-black dark:border-white/10 dark:from-slate-950 dark:to-black dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* LEFT SIDE */}
          <div>
            <h3 className="text-xl font-extrabold">Airport Help Service BD</h3>

            <p className="mt-4 text-sm leading-relaxed text-black/70 dark:text-white/70">
              Hazrat Shahjalal International Airport,<br />
              Dhaka, Bangladesh
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <p>
                📞 Phone:{" "}
                <a
                  href="tel:+880123456789"
                  className="font-semibold text-cyan-700 hover:underline dark:text-cyan-300"
                >
                  +880 1234-56789
                </a>
              </p>

              <p>
                💬 WhatsApp:{" "}
                <a
                  href="https://wa.me/880123456789"
                  target="_blank"
                  className="font-semibold text-green-600 hover:underline"
                >
                  Chat Now
                </a>
              </p>

              <p>
                💬 Login Your Account:{" "}
                <Link
                  href="/login"
                  className="font-semibold text-green-600 hover:underline"
                >
                  Login Here
                </Link>
              </p>
            </div>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-4">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                className="rounded-full bg-blue-600/10 p-3 text-blue-700 ring-1 ring-blue-600/20 transition hover:bg-blue-600/20 dark:bg-blue-500/15 dark:text-blue-300"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9v-3h2.5V9.4c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 3h-2.4v7A10 10 0 0 0 22 12" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                className="rounded-full bg-red-600/10 p-3 text-red-600 ring-1 ring-red-600/20 transition hover:bg-red-600/20 dark:bg-red-500/15 dark:text-red-300"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.5 6.2a2.9 2.9 0 0 0-2-2C19.8 3.7 12 3.7 12 3.7s-7.8 0-9.5.5a2.9 2.9 0 0 0-2 2A30.3 30.3 0 0 0 0 12a30.3 30.3 0 0 0 .5 5.8 2.9 2.9 0 0 0 2 2c1.7.5 9.5.5 9.5.5s7.8 0 9.5-.5a2.9 2.9 0 0 0 2-2A30.3 30.3 0 0 0 24 12a30.3 30.3 0 0 0-.5-5.8ZM9.8 15.5V8.5L15.8 12l-6 3.5Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE - GOOGLE MAP */}
          <div className="rounded-3xl overflow-hidden border border-black/10 shadow-xl shadow-black/5 dark:border-white/10 dark:shadow-black/30">
            <iframe
              src={embadedMapSrc}
              title="Google Map of Airport Help Service BD Location"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-10 border-t border-black/10 pt-6 text-center text-xs text-black/60 dark:border-white/10 dark:text-white/50">
          © {new Date().getFullYear()} Airport Help Service BD. All rights reserved.
        </div>
      </div>
    </footer>
  );
}