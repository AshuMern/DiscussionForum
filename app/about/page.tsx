import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Shield, Users, MessageSquare, Award } from "lucide-react";

const stats = [
  { icon: Users, label: "Citizens Connected", value: "4.2M+" },
  { icon: MessageSquare, label: "Discussions Started", value: "890K+" },
  { icon: Shield, label: "Government Bodies", value: "1,200+" },
  { icon: Award, label: "Issues Resolved", value: "156K+" },
];

export default function AboutPage() {
  return (
    <AppShell showRightSidebar={false}>
      <Card className="p-8 text-center bg-gradient-to-br from-primary to-info text-white border-0">
        <Shield size={40} className="mx-auto" />
        <h1 className="mt-3 text-display text-white">Bharat Samvad</h1>
        <p className="mt-2 text-body-lg text-white/90 max-w-xl mx-auto">
          Ek Bharat, Shreshth Samvad — a platform connecting citizens, communities, and government bodies
          in open, constructive conversation.
        </p>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 text-center">
            <s.icon size={22} className="mx-auto text-primary" />
            <p className="mt-2 text-h2 text-text">{s.value}</p>
            <p className="text-caption text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h2 className="text-h2 text-text">Our Mission</h2>
        <p className="mt-2 text-body text-text-secondary leading-relaxed">
          Bharat Samvad exists to close the distance between citizens and the institutions that serve them.
          Whether it&apos;s reporting a broken streetlight, following an official policy update, or organizing
          a community clean-up drive, every voice deserves a place to be heard — and every government body
          deserves a direct line to the people it serves.
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="text-h2 text-text">How It Works</h2>
        <div className="mt-3 flex flex-col gap-3 text-body text-text-secondary">
          <p>Citizens post updates, questions, and grievances in relevant community categories.</p>
          <p>Government bodies post verified official notices, marked with a civic seal.</p>
          <p>Everyone can browse freely; registered members can post, comment, and organize events.</p>
        </div>
      </Card>
    </AppShell>
  );
}
