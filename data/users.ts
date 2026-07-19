import { User } from "@/types";

export const users: User[] = [
  {
    id: "u1",
    name: "Neha Verma",
    role: "Ministry of Education",
    avatar: "https://i.pravatar.cc/150?img=47",
    verified: true,
    contributions: 2500,
    bio: "Joint Secretary, Dept. of School Education. Sharing updates on digital classrooms and literacy programs.",
    location: "New Delhi",
    joined: "March 2022",
  },
  {
    id: "u2",
    name: "Rohan Mehta",
    role: "Citizen Contributor",
    avatar: "https://i.pravatar.cc/150?img=12",
    verified: false,
    contributions: 1200,
    bio: "Volunteer coordinator, Pune Swachh Bharat chapter.",
    location: "Pune, Maharashtra",
    joined: "July 2023",
  },
  {
    id: "u3",
    name: "Amit Singh",
    role: "Citizen Contributor",
    avatar: "https://i.pravatar.cc/150?img=33",
    verified: false,
    contributions: 1800,
    location: "Lucknow, UP",
    joined: "Jan 2023",
  },
  {
    id: "u4",
    name: "Priya Nair",
    role: "Health Expert",
    avatar: "https://i.pravatar.cc/150?img=45",
    verified: true,
    contributions: 1600,
    location: "Kochi, Kerala",
    joined: "Sep 2022",
  },
  {
    id: "u5",
    name: "Kiran Joshi",
    role: "Policy Analyst",
    avatar: "https://i.pravatar.cc/150?img=25",
    verified: true,
    contributions: 980,
    location: "New Delhi",
    joined: "Nov 2023",
  },
  {
    id: "u6",
    name: "Aarav Sharma",
    role: "Citizen",
    avatar: "https://i.pravatar.cc/150?img=68",
    verified: false,
    contributions: 340,
    location: "Jaipur, Rajasthan",
    joined: "Feb 2024",
  },
  {
    id: "u7",
    name: "Ministry of Rural Development",
    role: "Government Body",
    avatar: "https://ui-avatars.com/api/?name=MoRD&background=1447E6&color=fff&bold=true",
    verified: true,
    contributions: 5200,
    location: "New Delhi",
    joined: "Jan 2021",
  },
  {
    id: "u8",
    name: "Sunita Rawat",
    role: "Skill Development Trainer",
    avatar: "https://i.pravatar.cc/150?img=32",
    verified: false,
    contributions: 760,
    location: "Dehradun, Uttarakhand",
    joined: "May 2023",
  },
];

export const currentUser = users[5];

export function getUser(id: string): User {
  return users.find((u) => u.id === id) ?? users[0];
}
