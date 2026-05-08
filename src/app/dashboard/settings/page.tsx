import { SettingsClient } from "./settings-client";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-orbitron font-bold text-foreground uppercase tracking-tighter">
          System <span className="text-primary">Configuration</span>
        </h1>
        <p className="text-muted-foreground text-sm">
          Manage your platform settings, integrations, and security protocols.
        </p>
      </div>

      <SettingsClient />
    </div>
  );
}

