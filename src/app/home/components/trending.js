"use client";
import Image from "next/image";

export default function TrendingBarbie() {
  const movies = [
    { title: "Barbie 2023", img: "/assets/movies/barbie1.jpg" },
    { title: "Barbie in the Nutcracker", img: "/assets/movies/barbie2.jpg" },
    { title: "Barbie as Rapunzel", img: "/assets/movies/barbie3.jpg" },
    { title: "Barbie: Princess Charm School", img: "/assets/movies/barbie4.jpg" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-black via-[#1a001a] to-black text-center text-white">
      <h2 className="text-4xl font-bold mb-12 text-[#FF00FF] drop-shadow-md">
        Trending Barbie Movies
      </h2>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {movies.map((movie, index) => (
          <div key={movie.title} className="flex flex-col items-center">
            {/* Movie Card */}
            <div className="bg-white/10 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
              <Image
                src={movie.img}
                alt={movie.title}
                width={400}
                height={500}
                className="object-cover w-full h-64"
              />
            </div>
            {/* Title below card */}
            <h3 className="mt-4 text-lg font-semibold text-gray-200">
              {movie.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
