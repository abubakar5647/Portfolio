import { Mail, Phone, MapPin } from "lucide-react";

export const personalData = {
  name: "Muhammad Abubakar",
  description: `a dedicated MERN Stack Developer specializing in building full-stack web and mobile applications using React Native, React.js, Node.js, Express.js, MongoDB, and MySQL. I focus on creating modern, scalable, and high-performance solutions with clean, maintainable code.`,
  github: "https://github.com/abubakar5647",
  facebook: "https://www.facebook.com/abubakar.ansari.967703/",
  linkedin: "https://www.linkedin.com/in/muhammad-abubakar-bb2a46304/",
  gmail: "abubakardev62@gmail.com",
  contact: "92 3269407599",
  location: "Ladhe Wala Warraich Gujranwala",
  message:
    "If you have any questions or concerns, please don't hesitate to contact me.I am open to any work opportunities that align with my skills and interests.",
};

export const contactInfo = [
  {
    icon: <Mail className="h-6 w-6 text-[#0f1729]" />,
    label: personalData.gmail,
  },
  {
    icon: <Phone className="h-6 w-6 text-[#0f1729]" />,
    label: `+${personalData.contact}`,
  },
  {
    icon: <MapPin className="h-6 w-6 text-[#0f1729]" />,
    label: personalData.location,
  },
];
