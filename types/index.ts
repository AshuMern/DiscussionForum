export type Category =
  | "Education For All"
  | "Swachh Bharat"
  | "Digital India"
  | "Health & Wellness"
  | "Infrastructure"
  | "Skill Development"
  | "Government Notice";

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  verified: boolean;
  contributions: number;
  bio?: string;
  location?: string;
  joined?: string;
}

export interface Community {
  id: string;
  name: string;
  icon: string;
  color: string;
  members: number;
  description: string;
  cover: string;
}

export interface Post {
  id: string;
  authorId: string;
  communityId: string;
  category: Category;
  title: string;
  description: string;
  images: string[];
  likes: number;
  comments: number;
  shares: number;
  views: number;
  timeAgo: string;
  commentPreview?: {
    userId: string;
    text: string;
  };
  status?: "Pending" | "Resolved" | "Official";
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  month: string;
  day: string;
  time: string;
  location: string;
  category: Category;
  attendees: number;
  cover: string;
}

export interface NotificationItem {
  id: string;
  type: "like" | "comment" | "mention" | "event" | "official";
  userId?: string;
  message: string;
  timeAgo: string;
  read: boolean;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}
