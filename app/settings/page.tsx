"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Toggle } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Card";
import { currentUser } from "@/data/users";

export default function SettingsPage() {
  return (
    <AppShell showRightSidebar={false}>
      <h1 className="text-h1 text-text">Settings</h1>

      <Card className="p-5">
        <h2 className="text-h3 text-text">Account</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-small font-medium text-text-secondary">Full Name</label>
            <Input defaultValue={currentUser.name} className="mt-1.5" />
          </div>
          <div>
            <label className="text-small font-medium text-text-secondary">Location</label>
            <Input defaultValue={currentUser.location} className="mt-1.5" />
          </div>
        </div>
        <div className="mt-4">
          <label className="text-small font-medium text-text-secondary">Bio</label>
          <Input defaultValue={currentUser.bio} className="mt-1.5" />
        </div>
        <Button className="mt-4" size="sm">
          Save Changes
        </Button>
      </Card>

      <Card className="p-5">
        <h2 className="text-h3 text-text">Notification Preferences</h2>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-body text-text">Likes and reactions</span>
            <Toggle defaultChecked />
          </div>
          <Divider />
          <div className="flex items-center justify-between">
            <span className="text-body text-text">Comments and replies</span>
            <Toggle defaultChecked />
          </div>
          <Divider />
          <div className="flex items-center justify-between">
            <span className="text-body text-text">Official government notices</span>
            <Toggle defaultChecked />
          </div>
          <Divider />
          <div className="flex items-center justify-between">
            <span className="text-body text-text">Event reminders</span>
            <Toggle />
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="text-h3 text-text">Privacy</h2>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-body text-text">Show my profile to other citizens</span>
            <Toggle defaultChecked />
          </div>
          <Divider />
          <div className="flex items-center justify-between">
            <span className="text-body text-text">Allow direct messages</span>
            <Toggle defaultChecked />
          </div>
        </div>
      </Card>
    </AppShell>
  );
}
