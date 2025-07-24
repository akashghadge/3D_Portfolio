type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Akash Ghadge — 3D Portfolio",
    fullName: "Akash Ghadge",
    email: "asghadge9@mail.com",
  },
  hero: {
    name: "Akash Ghadge",
    p: ["Product Engineer @TCS GAMELab", "Codeforces Specialist | LeetCode Knight (Top 3.4%)", "MERN Stack Developer | Game Developer"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I am Akash Ghadge, an award-winning Systems Engineer at TCS iON GAMELab with a strong foundation in Computer Engineering (9 CGPA) and top competitive programming credentials—including LeetCode Knight (top 3.4%), Codeforces Specialist, and over 1500 solved DSA problems—which demonstrate my exceptional problem-solving skills and algorithmic expertise. With over a year of experience in full-stack development using React, Node.js, Express, and MongoDB, and hands-on work on immersive e-learning games built with Phaser.js, THREE.js, and Babylon.js, I have successfully delivered scalable, high-performance applications and optimized development workflows by 30% through reusable templates.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Following projects showcases my skills and experience through
    real-world examples of my work. Each project is briefly described with
    links to code repositories and live demos in it. It reflects my
    ability to solve complex problems, work with different technologies,
    and manage projects effectively.`,
    },
  },
};
