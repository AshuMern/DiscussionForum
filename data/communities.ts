import { Community } from "@/types";

export const communities: Community[] = [
  {
    id: "c1",
    name: "Digital India",
    icon: "Laptop",
    color: "#1447E6",
    members: 84210,
    description: "Discussions on e-governance, digital literacy, and technology-led public service delivery.",
    cover: "https://picsum.photos/seed/digitalindia/1200/300",
  },
  {
    id: "c2",
    name: "Swachh Bharat",
    icon: "Sparkles",
    color: "#16A34A",
    members: 132450,
    description: "Community-driven cleanliness drives, waste management, and sanitation initiatives.",
    cover: "https://picsum.photos/seed/swachhbharat/1200/300",
  },
  {
    id: "c3",
    name: "Education For All",
    icon: "GraduationCap",
    color: "#7C3AED",
    members: 67300,
    description: "Access to quality education, digital classrooms, and literacy programs across India.",
    cover: "https://picsum.photos/seed/educationforall/1200/300",
  },
  {
    id: "c4",
    name: "Health & Wellness",
    icon: "HeartPulse",
    color: "#DC2626",
    members: 58900,
    description: "Public health awareness, wellness camps, and access-to-healthcare discussions.",
    cover: "https://picsum.photos/seed/healthwellness/1200/300",
  },
  {
    id: "c5",
    name: "Skill Development",
    icon: "Hammer",
    color: "#D97706",
    members: 41200,
    description: "Vocational training, employability programs, and skilling success stories.",
    cover: "https://picsum.photos/seed/skilldev/1200/300",
  },
];

export function getCommunity(id: string): Community {
  return communities.find((c) => c.id === id) ?? communities[0];
}
