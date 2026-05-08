"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Shield, Database, Bell, Layout, Store, Globe, Coins } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function SettingsClient() {
  const [activeTab, setActiveTab] = useState("database");
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate save
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    toast.success("Settings saved successfully");
  };

  const menuItems = [
    { id: "database", icon: Database, label: "Database" },
    { id: "store", icon: Store, label: "Store Info" },
    { id: "security", icon: Shield, label: "Security" },
    { id: "notifications", icon: Bell, label: "Alerts" },
    { id: "branding", icon: Layout, label: "Branding" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="space-y-1">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className={cn(
              "w-full justify-start transition-all",
              activeTab === item.id 
                ? "text-primary bg-primary/10 border border-primary/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]" 
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            )}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon className="w-4 h-4 mr-2" /> {item.label}
          </Button>
        ))}
      </div>

      <div className="md:col-span-3 space-y-6">
        {activeTab === "database" && (
          <Card className="glass border-white/5">
            <CardHeader>
              <CardTitle className="text-sm font-bold font-orbitron text-primary uppercase tracking-wider">Google Sheets Integration</CardTitle>
              <CardDescription className="text-[10px]">Your pseudo-relational database configuration.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label className="text-xs uppercase text-muted-foreground">Spreadsheet ID</Label>
                <Input value="1uidt27RT526BbFC8vPTFxqk3RNTQFqUtrOl1A4QpFII" className="bg-white/5 border-white/10 font-mono text-xs" disabled />
                <p className="text-[10px] text-muted-foreground italic">Connected to GreenVault Master Sheet.</p>
              </div>
              <Separator className="bg-white/5" />
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-xs font-bold uppercase">Automatic Backup</h4>
                  <p className="text-[10px] text-muted-foreground">Snapshot every 24 hours to Google Drive.</p>
                </div>
                <Button variant="outline" size="sm" className="glass border-white/10 text-[10px]">ENABLE</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "store" && (
          <Card className="glass border-white/5">
            <CardHeader>
              <CardTitle className="text-sm font-bold font-orbitron text-primary uppercase tracking-wider">Store Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label className="text-xs uppercase text-muted-foreground">Store Name</Label>
                <Input defaultValue="GREENVAULT DISPENSARY" className="bg-white/5 border-white/10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label className="text-xs uppercase text-muted-foreground">Currency</Label>
                  <div className="relative">
                    <Coins className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input defaultValue="INR (₹)" className="pl-10 bg-white/5 border-white/10" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label className="text-xs uppercase text-muted-foreground">Tax Registration (GST)</Label>
                  <Input defaultValue="27AAAAA0000A1Z5" className="bg-white/5 border-white/10 font-mono" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label className="text-xs uppercase text-muted-foreground">Physical Address</Label>
                <Input defaultValue="123 Emerald St, Mumbai, Maharashtra" className="bg-white/5 border-white/10" />
              </div>
              <Button onClick={handleSave} disabled={isLoading} className="bg-primary text-primary-foreground font-bold emerald-glow">
                {isLoading ? "SAVING..." : "SAVE STORE INFO"}
              </Button>
            </CardContent>
          </Card>
        )}

        {activeTab === "branding" && (
          <Card className="glass border-white/5">
            <CardHeader>
              <CardTitle className="text-sm font-bold font-orbitron text-primary uppercase tracking-wider">Visual Branding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold">GV</div>
                    <div>
                      <p className="text-xs font-bold uppercase">Store Logo</p>
                      <p className="text-[10px] text-muted-foreground">Appears on receipts and dashboard.</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="glass border-white/10 text-[10px]">UPLOAD</Button>
                </div>
                <div className="grid gap-2">
                  <Label className="text-xs uppercase text-muted-foreground">Primary Theme Color</Label>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary border-2 border-white/20 cursor-pointer" />
                    <div className="w-8 h-8 rounded-full bg-blue-500 hover:scale-110 transition-transform cursor-pointer" />
                    <div className="w-8 h-8 rounded-full bg-purple-500 hover:scale-110 transition-transform cursor-pointer" />
                    <div className="w-8 h-8 rounded-full bg-orange-500 hover:scale-110 transition-transform cursor-pointer" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
