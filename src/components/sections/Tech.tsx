import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { technologies, skillGroups } from "../../constants";
import { config } from "../../constants/config";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";

const Tech = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.tech} />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            variants={fadeIn("up", "spring", index * 0.15, 0.75)}
            className="bg-tertiary rounded-2xl p-6"
          >
            <h3 className="text-[18px] font-bold text-white">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="bg-black-100 text-white-100 rounded-full px-3 py-1 text-[13px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 flex flex-row flex-wrap justify-center gap-6 sm:gap-8">
        {technologies.map((technology, index) => (
          <div
            key={technology.name}
            className="tech-tile"
            style={{ animationDelay: `${(index % 5) * -1.2}s` }}
          >
            <div className="tech-tile__inner">
              <img
                src={technology.icon}
                alt=""
                loading="lazy"
                className="h-12 w-12 object-contain"
              />
            </div>
            <span className="tech-tile__label">{technology.name}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
