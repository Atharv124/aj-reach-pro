import React from "react";
import { motion } from "framer-motion";
import { Target, MapPin, Users, ClipboardCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const BouncyCardsFeatures = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 text-foreground">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end md:px-8">
        <div>
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Door-to-Door Delivery
          </span>
          <h2 className="max-w-2xl text-4xl font-bold leading-[1.15] md:text-5xl">
            Leaflet Distribution
            <span className="block bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              That Delivers Results
            </span>
          </h2>
        </div>
        <Link to="/distribution">
          <Button size="lg" className="shadow-elevated">
            Learn More
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>

      <div className="mb-4 grid grid-cols-12 gap-4">
        <BounceCard className="col-span-12 md:col-span-4">
          <CardTitle>Targeted Delivery</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-violet-400 to-purple-600 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg]">
            <Target className="h-16 w-16 text-white/90" strokeWidth={1.5} />
            <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">
              Reach specific postcodes and demographics that matter most to your business.
            </p>
          </div>
        </BounceCard>
        <BounceCard className="col-span-12 md:col-span-8">
          <CardTitle>GPS-Tracked Distribution</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg]">
            <MapPin className="h-16 w-16 text-white/90" strokeWidth={1.5} />
            <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">
              Real-time tracking ensures every leaflet reaches its intended destination — full transparency from start to finish.
            </p>
          </div>
        </BounceCard>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <BounceCard className="col-span-12 md:col-span-8">
          <CardTitle>Experienced Local Team</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg]">
            <Users className="h-16 w-16 text-white/90" strokeWidth={1.5} />
            <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">
              Professional distributors who know the area and take pride in accurate, timely delivery to every doorstep.
            </p>
          </div>
        </BounceCard>
        <BounceCard className="col-span-12 md:col-span-4">
          <CardTitle>Full Reporting</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-fuchsia-500 to-violet-700 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg]">
            <ClipboardCheck className="h-16 w-16 text-white/90" strokeWidth={1.5} />
            <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">
              Detailed reports so you know exactly where your leaflets went.
            </p>
          </div>
        </BounceCard>
      </div>
    </section>
  );
};

const BounceCard = ({ className, children }: { className?: string; children: React.ReactNode }) => {
  return (
    <motion.div
      whileHover={{ scale: 0.95, rotate: "-1deg" }}
      className={`group relative min-h-[300px] cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200/50 p-8 shadow-soft ${className}`}
    >
      {children}
    </motion.div>
  );
};

const CardTitle = ({ children }: { children: React.ReactNode }) => {
  return <h3 className="mx-auto text-center text-3xl font-semibold text-foreground">{children}</h3>;
};
