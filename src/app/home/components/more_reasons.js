"use client";
import {
  Tv,
  Download,
  MonitorSmartphone,
  Baby,
} from "lucide-react";

export default function MoreReasons() {
  const reasons = [
    {
      title: "Enjoy on your TV",
      desc: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
      Icon: Tv,
    },
    {
      title: "Download your shows to watch offline",
      desc: "Save your favorites easily and always have something to watch.",
      Icon: Download,
    },
    {
      title: "Watch everywhere",
      desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      Icon: MonitorSmartphone,
    },
    {
      title: "Create profiles for kids",
      desc: "Send kids on adventures with their favorite characters in a space made just for them — free with your membership.",
      Icon: Baby,
    },
  ];

  return (
    <section className="py-20 bg-[#121212] text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-12">More Reasons to Join</h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-b from-[#1c1c1c] to-[#0f0f0f] rounded-2xl p-6 flex flex-col justify-between shadow-md hover:scale-105 transition-transform duration-300"
            >
              {/* Text */}
              <div>
                <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Icon */}
              <div className="mt-6 flex justify-end text-fuchsia-500">
                <item.Icon size={48} strokeWidth={1.5} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
