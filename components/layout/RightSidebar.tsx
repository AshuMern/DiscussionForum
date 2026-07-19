import { TrendingTopics } from "@/components/widgets/TrendingTopics";
import { UpcomingEvents } from "@/components/widgets/UpcomingEvents";
import { TopContributors } from "@/components/widgets/TopContributors";
import {
  GovernmentNotices,
  QuickPoll,
  SuggestedCommunities,
  VolunteerBanner,
  WeatherWidget,
} from "@/components/widgets/MiscWidgets";

export function RightSidebar() {
  return (
    <aside className="hidden xl:flex xl:flex-col gap-4 w-[320px] shrink-0 h-fit sticky top-20 pb-8">
      <WeatherWidget />
      <TrendingTopics />
      <UpcomingEvents />
      <TopContributors />
      <GovernmentNotices />
      <QuickPoll />
      <SuggestedCommunities />
      <VolunteerBanner />
    </aside>
  );
}
