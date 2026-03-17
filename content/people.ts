import { CommitteeDepartment, LeadershipMessage } from "@/lib/types";

// Update this file for leadership notes, organising committee names, image paths, and direct contact details.
export const leadershipMessages: LeadershipMessage[] = [
  {
    role: "From the Principal's Desk",
    name: "Principal, THK Jain College",
    initials: "PR",
    image: "/images/placeholders/principal-slot.svg",
    note:
      "It is a pleasure to see FINAST₹A evolve into a meaningful academic platform that encourages students to think beyond the classroom and engage with the real dynamics of commerce, finance, and strategic decision-making. Initiatives like this reflect the spirit of THK Jain College, where learning is complemented by creativity, collaboration, and student leadership.",
  },
  {
    role: "From the Chairperson's Desk",
    name: "Professor Saptarshi Chakraborty",
    initials: "SC",
    image: "/images/placeholders/chairperson-slot.svg",
    note:
      "FINAST₹A reflects the spirit of academic curiosity and student initiative that we strive to cultivate at THK Jain College. By bringing together students from diverse institutions to engage in discussions, simulations, and strategic challenges, the fest creates a platform where theoretical knowledge meets practical thinking.",
  },
  {
    role: "From the Convenor's Desk",
    name: "Harsh Binani",
    initials: "HB",
    image: "/images/placeholders/convenor-harsh-slot.svg",
    note:
      "FINAST₹A has always been more than an event - it is a platform built by students who believe learning should go beyond textbooks. As Convenor, my goal is to continue building a space where students challenge ideas, test their thinking, and experience the real dynamics of strategy, finance, and competition.",
  },
  {
    role: "From the Convenor's Desk",
    name: "Sania Shah",
    initials: "SS",
    image: "/images/placeholders/convenor-sania-slot.svg",
    note:
      "FINAST₹A represents the collective effort, creativity, and determination of a student team committed to building a meaningful platform for learning and collaboration. Our aim is to create an environment where participants not only compete but also gain valuable exposure to the practical dimensions of commerce, finance, and leadership.",
  },
];

const committeeImage = "/images/placeholders/committee-member-slot.svg";

export const organisingCommittee: CommitteeDepartment[] = [
  {
    department: "Registration",
    members: [
      { name: "Ayush Sarogi", designation: "Lead", image: committeeImage },
      { name: "Cherry Goenka", designation: "Co-Lead", image: committeeImage },
    ],
  },
  {
    department: "Banking",
    members: [
      { name: "Harshit Taparia", designation: "Lead", image: committeeImage },
      { name: "Debojit Dey", designation: "Co-Lead", image: committeeImage },
    ],
  },
  {
    department: "Hospitality",
    members: [
      { name: "Avinash Singh", designation: "Lead", image: committeeImage },
      { name: "Mansi Vyas", designation: "Co-Lead", image: committeeImage },
    ],
  },
  {
    department: "Logistics",
    members: [
      { name: "Manthan Agarwal", designation: "Lead", image: committeeImage },
      { name: "Aditya Paswan", designation: "Co-Lead", image: committeeImage },
    ],
  },
  {
    department: "Digital",
    members: [
      { name: "Ayush Ghosh", designation: "Lead", image: committeeImage },
      { name: "Stabak Paul", designation: "Co-Lead", image: committeeImage },
    ],
  },
  {
    department: "CR Relations",
    members: [
      { name: "Khusboo Gupta", designation: "Lead", image: committeeImage },
      { name: "Siddhi Jaiswal", designation: "Co-Lead", image: committeeImage },
    ],
  },
  {
    department: "Event Management",
    members: [
      { name: "Krishank Jaiswal", designation: "Lead", image: committeeImage },
      { name: "Smita Karmakar", designation: "Co-Lead", image: committeeImage },
    ],
  },
  {
    department: "Security",
    members: [{ name: "Drishti Gupta", designation: "Lead", image: committeeImage }],
  },
  {
    department: "Public Relations",
    members: [
      { name: "Ashutosh Mishra", designation: "Lead", image: committeeImage },
      { name: "Aaryan Singh", designation: "Co-Lead", image: committeeImage },
    ],
  },
];

export const contactDirectory = [
  {
    role: "Convenor",
    name: "Harsh Binani",
    phone: "6291404199",
    email: "Harshbinani.convenor@finastra.in",
  },
  {
    role: "PR Head",
    name: "Ashutosh Mishra",
    phone: "8240651549",
    email: "Ashutoshmishra.PR@finastra.in",
  },
];
