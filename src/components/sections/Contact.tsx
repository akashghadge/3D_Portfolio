import { motion } from "framer-motion";

import { EarthCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { InView } from "../atoms/InView";

// The EmailJS contact form that used to live here was commented out and is
// removed to keep the build clean. It is in git history (commit 52c9a62).
const Contact = () => {
  return (
    <div className="flex flex-col-reverse gap-10 overflow-hidden xl:mt-12 xl:flex-row">
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="h-[350px] md:h-[550px] xl:h-[550px] xl:flex-1"
      >
        <InView className="h-full w-full" once={false}>
          <EarthCanvas />
        </InView>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
