import {
  BedDouble,
  Briefcase,
  Car,
  Dumbbell,
  Mountain,
  Salad,
} from "lucide-react";
import { motion } from "framer-motion";

// UPDATED: Renamed the component for clarity
const ExperienceSection = () => {
  // UPDATED: Added a 'description' property to each item
  const items = [
    {
      icon: <Dumbbell size={32} />,
      label: "Training",
      description: "That pushes your limits.",
    },
    {
      icon: <Salad size={32} />,
      label: "Nutrition",
      description: "That fuels clarity.",
    },
    {
      icon: <BedDouble size={32} />,
      label: "Recovery",
      description: "That restores your edge.",
    },
    {
      icon: <Briefcase size={32} />,
      label: "Co-Working",
      description: "And community that connect you with the right people.",
    },
    {
      icon: <Car size={32} />,
      label: "Transfers",
      description: "That make your journey seamless.",
    },
    {
      icon: <Mountain size={32} />,
      label: "Excursions",
      description: "That remind you what freedom feels like.",
    },
  ];

  return (
    <section
      className="bg-black text-white py-20 md:py-28 relative overflow-hidden
                 [background-image:radial-gradient(ellipse_80%_80%_at_top_left,rgba(239,68,68,0.15),transparent),radial-gradient(ellipse_80%_80%_at_bottom_right,rgba(239,68,68,0.15),transparent)]"
    >
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black to-transparent z-2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent z-2 pointer-events-none" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* NEW: Added Headline and Subtitle from the brief */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold tracking-tight"
        >
          Every Element Curated. Every Move Purposeful.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-3xl mx-auto text-lg text-gray-300"
        >
          This isn’t a holiday —{' '}
          <span className="text-white font-semibold">it’s a system.</span> Every
          detail of Thybrid is designed to rebuild your body, mind, and
          direction.
        </motion.p>

        {/* UPDATED: Added margin-top to create space from the new text */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 mt-20">
          {items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-start text-center gap-4 p-6 bg-black/30 rounded-lg border border-white/10 shadow-[0_4px_15px_rgba(239,68,68,0.15)] hover:shadow-[0_4px_25px_rgba(239,68,68,0.25)] transition-shadow duration-300"
            >
              <div className="text-red-500">{item.icon}</div>
              <span className="text-sm font-semibold uppercase tracking-wider text-gray-200">
                {item.label}
              </span>
              {/* NEW: Added description text */}
              <p className="text-xs text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 text-xl text-gray-300 font-medium"
        >
          You arrive with intent —{' '}
          <span className="text-white">
            we provide the environment for change.
          </span>
        </motion.p>

        {/* NEW: Added the optional tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 text-base text-gray-400 italic"
        >
          “Here, training is the tool. The network is the advantage.”
        </motion.p>
      </div>
    </section>
  );
};

export default ExperienceSection;