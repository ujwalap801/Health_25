interface FeatureItem {
  iconImg?: string;
  title: string;
  desc: string;
}

import { ShineBorder } from "./ui/shine-border";

import Video from "../assets/Video.png"
import Audio from "../assets/Audio.png";
import Expert from "../assets/Expert.png"
import Webinar from "../assets/Webinar.jpg"

import HealthImg from "../assets/Ai_Health.png"

export default function Features() {
  const list: FeatureItem[] = [
    {
      iconImg: Video,
      title: "Video Content",
      desc: "Watch genuine health videos created by certified experts.",
    },
    {
      iconImg: Audio,
      title: "Audio & Podcasts",
      desc: "Listen to thoughtful wellness content on the go.",
    },
    {

      iconImg: Expert,
      title: "Expert Blogs",
      desc: "Clear, simple and verified explanations for everyone.",
    },
    {
      iconImg: Webinar,
      title: "Live Webinars",
      desc: "Attend real-time expert-led wellness discussions.",
    },
  ];

  return (
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">


          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-snug">
            Features Built&nbsp;
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent drop-shadow-md">
              for you
            </span>
          </h2>



          <p className="text-gray-600 max-w-2xl mx-auto">
            Simple and helpful tools designed to make health information calm
            and easy.
          </p>
        </div>



        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {list.map((f, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl text-center relative bg-white overflow-hidden shadow-sm border border-gray-200 hover:shadow-cyan-700 hover:shadow-lg transition-all"
            >
              <ShineBorder />


              <div className="flex justify-center mb-4">

                <div className="w-16 h-16 rounded-2xl bg-blue-300 flex items-center justify-center">
                  <img
                    src={f.iconImg}
                    alt={f.title}

                    className=" w-20 h-20 object-contain mix-blend-multiply"
                  />
                </div>

              </div>

              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-600 font-medium">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 rounded-3xl relative overflow-hidden bg-white border shadow-sm">
          <ShineBorder />

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">



            <div className="w-24 h-24 rounded-full flex items-center justify-center">
              <img
                src={HealthImg}
                alt="AI Health Assistant"
                className="w-25 h-25 object-contain"
              />
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-3 text-center">AI Health Assistant</h3>

              <p className="text-gray-600 text-lg">

                Smart AI support with medically informed insights, refined and verified by professionals.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
