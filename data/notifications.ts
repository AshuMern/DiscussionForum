import { NotificationItem } from "@/types";

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    type: "like",
    userId: "u1",
    message: "Neha Verma and 45 others liked your post about the Sector 9 pothole.",
    timeAgo: "10m ago",
    read: false,
  },
  {
    id: "n2",
    type: "comment",
    userId: "u4",
    message: "Priya Nair commented: \"Will there be a dental check-up too?\"",
    timeAgo: "32m ago",
    read: false,
  },
  {
    id: "n3",
    type: "official",
    userId: "u7",
    message: "Ministry of Rural Development posted a new official notice in Digital India.",
    timeAgo: "1h ago",
    read: false,
  },
  {
    id: "n4",
    type: "event",
    message: "Reminder: Digital India Workshop starts tomorrow at 11:00 AM.",
    timeAgo: "3h ago",
    read: true,
  },
  {
    id: "n5",
    type: "mention",
    userId: "u5",
    message: "Kiran Joshi mentioned you in a comment on the Wi-Fi policy draft.",
    timeAgo: "6h ago",
    read: true,
  },
  {
    id: "n6",
    type: "like",
    userId: "u8",
    message: "Sunita Rawat and 12 others liked your comment.",
    timeAgo: "1d ago",
    read: true,
  },
];
