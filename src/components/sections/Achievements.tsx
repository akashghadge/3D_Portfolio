import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { certifications, achievements, education } from "../../constants";
import { Header } from "../atoms/Header";
import { TCredential } from "../../types";

const CredentialItem: React.FC<TCredential> = ({
  title,
  detail,
  link,
  linkLabel,
}) => (
  <li className="border-l-2 border-[#915EFF] pl-4">
    <p className="text-[16px] font-semibold text-white">{title}</p>
    <p className="text-secondary mt-1 text-[14px]">
      {detail}
      {link && (
        <>
          {" · "}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#915EFF] hover:underline"
          >
            {linkLabel ?? "Link"}
          </a>
        </>
      )}
    </p>
  </li>
);

const Card: React.FC<{
  index: number;
  title: string;
  children: React.ReactNode;
}> = ({ index, title, children }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.3, 0.75)}
    className="bg-tertiary rounded-2xl p-6 sm:p-8"
  >
    <h3 className="mb-6 text-[22px] font-bold text-white">{title}</h3>
    {children}
  </motion.div>
);

const Achievements = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.achievements} />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Card index={0} title="Certifications">
          <ul className="flex flex-col gap-5">
            {certifications.map((item) => (
              <CredentialItem key={item.title} {...item} />
            ))}
          </ul>
        </Card>

        <Card index={1} title="Education">
          <p className="text-[16px] font-semibold text-white">
            {education.degree}
          </p>
          <p className="text-secondary mt-1 text-[14px]">
            {education.school}, {education.location}
          </p>
          <p className="text-secondary mt-1 text-[14px]">{education.date}</p>
          <ul className="text-white-100 ml-5 mt-4 list-disc space-y-2 text-[14px]">
            {education.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Card>

        <div className="lg:col-span-2">
          <Card index={2} title="Competitive Programming">
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {achievements.map((item) => (
                <CredentialItem key={item.title} {...item} />
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Achievements, "achievements");
