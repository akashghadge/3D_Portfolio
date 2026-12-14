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
    tech: TSection;
    achievements: TSection;
  };
};

export const config: TConfig = {
  html: {
    title: "Akash Ghadge — 3D Portfolio",
    fullName: "Akash Ghadge",
    email: "asghadge9@gmail.com",
  },
  hero: {
    name: "Akash Ghadge",
    p: [
      "Software Engineer @ Qode Advisors",
      "Backend, Data & Full-Stack | AWS Certified",
      "LeetCode Knight (Top 3.2%) | Codeforces Specialist",
    ],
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
      content: `I'm Akash Ghadge, a software engineer who builds products end to end, from the database and APIs to the screens clients use. At Qode Advisors I own the firm's platforms end to end, from infrastructure and databases to backend services and the frontend. Before that I spent two and a half years at TCS shipping 10+ production web apps for TCS iON's learning and assessment platform, used by hundreds of thousands of students. I'm an AWS Certified Solutions Architect, a LeetCode Knight (top 3.2%) and Codeforces Specialist, and I graduated in Computer Engineering with a 9 CGPA and Honours in AI.`,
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
      content: `A few projects I've built outside work. Each card links to the source code, and to a live demo where one is running.`,
    },
    tech: {
      p: "What I work with",
      h2: "Skills.",
    },
    achievements: {
      p: "Credentials",
      h2: "Certifications & Education.",
    },
  },
};
