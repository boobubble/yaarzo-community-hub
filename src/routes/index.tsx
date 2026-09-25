import { createFileRoute } from "@tanstack/react-router";
import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  Bell,
  Compass,
  Crown,
  Flame,
  HeartHandshake,
  Home,
  Image,
  Menu,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Palette,
  Paperclip,
  PenLine,
  Radio,
  Search,
  Send,
  ShieldCheck,
  Sun,
  Trophy,
  UserPlus,
  Users,
  X,
  LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { CodyMember } from "@/lib/codychat-adapter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yaarzo — Community Chat" },
      {
        name: "description",
        content: "Yaarzo community chat, rooms, conversations and social spaces.",
      },
      { property: "og:title", content: "Yaarzo — Community Chat" },
      {
        property: "og:description",
        content: "Join conversations and explore community spaces on Yaarzo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: YaarzoChat,
});

type NavItem = {
  label: string;
  icon: typeof Home;
  badge?: string;
  tone?: "violet" | "pink" | "cyan" | "amber" | "green";
};

type YaarzoTheme = "glass" | "cyber" | "neon" | "black";
type Appearance = "light" | "dark";

const themeLabels: Record<YaarzoTheme, string> = {
  glass: "Premium Glass",
  cyber: "Cyberpunk",
  neon: "Neon Glass",
  black: "Black",
};

function AppearanceToggle({ value, onChange }: { value: Appearance; onChange: (appearance: Appearance) => void }) {
  const next = value === "dark" ? "light" : "dark";
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={() => onChange(next)}
      className="appearance-toggle size-8 shrink-0 border-border bg-secondary/70"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      {value === "dark" ? <Sun className="text-amber" /> : <Moon className="text-primary" />}
    </Button>
  );
}

function ThemePicker({ value, onChange, compact = false }: { value: YaarzoTheme; onChange: (theme: YaarzoTheme) => void; compact?: boolean }) {
  return (
    <div className={compact ? "w-9" : "w-full"}>
      <Select value={value} onValueChange={(next) => onChange(next as YaarzoTheme)}>
        <SelectTrigger aria-label="Choose visual theme" className={`${compact ? "w-9 px-2 [&>span]:hidden [&>svg:last-child]:hidden" : "w-full"} theme-trigger h-8 border-border bg-secondary/70 text-[9px] shadow-brand`}>
          <Palette className="size-3.5 shrink-0 text-highlight" />
          <SelectValue />
          {!compact ? <span className="ml-auto flex items-center gap-0.5" aria-hidden="true"><i className="size-1.5 rounded-full bg-highlight" /><i className="size-1.5 rounded-full bg-cyan" /><i className="size-1.5 rounded-full bg-amber" /></span> : null}
        </SelectTrigger>
        <SelectContent>
          {Object.entries(themeLabels).map(([theme, label]) => (
            <SelectItem key={theme} value={theme}>{label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

const primaryNavigation: NavItem[] = [
  { label: "Home", icon: Home, tone: "cyan" },
  { label: "Feed", icon: Compass, tone: "amber" },
  { label: "Trending", icon: Flame, tone: "pink" },
  { label: "Find Friends", icon: UserPlus, tone: "violet" },
  { label: "Chatrooms", icon: MessageCircle, tone: "cyan" },
  { label: "Poetry / Shayari", icon: PenLine, tone: "violet" },
  { label: "Competitions", icon: Trophy, tone: "amber" },
  { label: "Confessions", icon: HeartHandshake, tone: "pink" },
  { label: "Live Arena", icon: Radio, tone: "pink" },
  { label: "Leaderboard", icon: Crown, tone: "amber" },
];

const personalNavigation: NavItem[] = [
  { label: "Friend Requests", icon: Users, tone: "cyan" },
  { label: "Notifications", icon: Bell, tone: "pink" },
  { label: "Direct Messages", icon: Send, tone: "violet" },
];

function Brand() {
  return (
    <div className="flex h-[68px] items-center gap-2.5 border-b border-sidebar-border px-3.5">
      <div className="brand-mark flex size-9 items-center justify-center rounded-lg text-highlight-foreground">
        <HeartHandshake className="size-[18px]" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <div className="font-display text-[19px] font-extrabold italic leading-none text-foreground">Yaarzo</div>
        <div className="mt-1 truncate text-[8px] font-bold uppercase text-muted-foreground">Chat · Connect · Belong</div>
      </div>
      <MoreHorizontal className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
    </div>
  );
}

function Navigation({ active, onSelect }: { active: string; onSelect: (label: string) => void }) {
  const renderItem = ({ label, icon: Icon, badge, tone = "violet" }: NavItem) => {
    const selected = active === label;
    return (
      <Button
        key={label}
        variant="ghost"
        onClick={() => onSelect(label)}
        className={`nav-row h-8 w-full justify-start gap-2.5 rounded-md px-2.5 text-[11px] font-semibold ${selected ? "active-glow bg-sidebar-accent text-sidebar-primary" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"}`}
      >
        <Icon className={`nav-icon nav-icon-${tone} size-4 ${selected ? "is-selected" : ""}`} aria-hidden="true" />
        <span className="truncate">{label}</span>
        {badge ? <span className="ml-auto rounded-full bg-alert px-2 py-0.5 text-[10px] text-alert-foreground shadow-alert">{badge}</span> : null}
      </Button>
    );
  };

  return (
    <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-2.5 py-2.5 scrollbar-none" aria-label="Yaarzo navigation">
      <div className="space-y-0.5">{primaryNavigation.slice(0, 4).map(renderItem)}</div>
      <p className="mb-1 mt-2.5 px-2.5 text-[8px] font-extrabold uppercase text-muted-foreground">Community</p>
      <div className="space-y-0.5">{primaryNavigation.slice(4).map(renderItem)}</div>
      <p className="mb-1 mt-2.5 px-2.5 text-[8px] font-extrabold uppercase text-muted-foreground">Social</p>
      <div className="space-y-0.5">{personalNavigation.map(renderItem)}</div>
    </nav>
  );
}

function LeftSidebar({
  active,
  onSelect,
  guestName,
  onGuestLogin,
  onLogout,
  mobile,
  onClose,
  theme,
  onThemeChange,
  appearance,
  onAppearanceChange,
}: {
  active: string;
  onSelect: (label: string) => void;
  guestName: string | undefined;
  onGuestLogin: () => void;
  onLogout: () => void;
  mobile?: boolean;
  onClose?: () => void;
  theme: YaarzoTheme;
  onThemeChange: (theme: YaarzoTheme) => void;
  appearance: Appearance;
  onAppearanceChange: (appearance: Appearance) => void;
}) {
  return (
    <aside className={`${mobile ? "flex" : "hidden lg:flex"} premium-panel h-full w-[208px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar`}>
      <div className="relative">
        <Brand />
        {mobile ? (
          <Button variant="ghost" size="icon" onClick={onClose} className="absolute right-3 top-3 text-muted-foreground" aria-label="Close menu">
            <X />
          </Button>
        ) : null}
      </div>
      <div className="px-2.5 pt-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input aria-label="Search Yaarzo" placeholder="Search rooms, users, posts…" className="h-8 border-sidebar-border bg-background/55 pl-8 text-[10px]" />
        </div>
      </div>
      <Navigation active={active} onSelect={onSelect} />
      <div className="space-y-2 border-t border-sidebar-border p-2.5">
        <div className="flex items-center gap-1.5">
          <ThemePicker value={theme} onChange={onThemeChange} />
          <AppearanceToggle value={appearance} onChange={onAppearanceChange} />
        </div>
        <div className="flex items-center gap-2 rounded-md border border-sidebar-border bg-background/35 px-2 py-1.5">
          <div className="flex size-8 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground">
            <Users className="size-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-bold text-foreground">{guestName ?? "Guest"}</p>
            <p className="truncate text-[8px] text-muted-foreground">{guestName ? "Online through CodyChat" : "Continue to join chat"}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={guestName ? onLogout : onGuestLogin}
            aria-label={guestName ? "Log out" : "Continue as guest"}
            className="size-8 text-muted-foreground"
          >
            {guestName ? <LogOut /> : <MoreHorizontal />}
          </Button>
        </div>
      </div>
    </aside>
  );
}

function MembersPanel({ members, loading, mobile, onClose }: { members: CodyMember[]; loading: boolean; mobile?: boolean; onClose?: () => void }) {
  return (
    <aside className={`${mobile ? "flex" : "hidden lg:flex"} premium-panel h-full w-[202px] shrink-0 flex-col border-l border-border bg-card`}>
      <header className="flex h-[68px] items-center justify-between border-b border-border px-3.5">
        <div>
          <h2 className="text-[13px] font-extrabold text-foreground">Members</h2>
          <p className="mt-0.5 text-[9px] text-muted-foreground">{members.length ? `${members.length} online` : "Room roster"}</p>
        </div>
        {mobile ? (
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close members">
            <X />
          </Button>
        ) : (
          <Button variant="ghost" size="icon" aria-label="Member options" className="text-muted-foreground">
            <MoreHorizontal />
          </Button>
        )}
      </header>
      <div className="border-b border-border p-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3 -translate-y-1/2 text-muted-foreground" />
          <Input disabled aria-label="Search room members" placeholder="Search members…" className="h-8 bg-background/45 pl-7 text-[9px]" />
        </div>
      </div>
      {members.length ? (
        <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-2 scrollbar-none">
          {members.map((member) => (
            <div key={member.id} className="member-row flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-secondary">
              <div className="relative size-8 shrink-0">
                {member.avatar ? (
                  <img src={member.avatar} alt="" className="size-8 rounded-full border border-border object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="flex size-8 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground"><Users className="size-3.5" /></div>
                )}
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-card bg-success shadow-brand" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-bold text-foreground">{member.name}</p>
                <p className="truncate text-[8px] text-muted-foreground">
                  {[member.gender, member.level !== undefined ? `Level ${member.level}` : undefined].filter(Boolean).join(" · ") || "Online"}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center px-7 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground">
            <Users className="size-6" />
          </div>
          <h3 className="text-sm font-bold text-foreground">{loading ? "Loading room members" : "Continue as Guest"}</h3>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {loading ? "Checking CodyChat’s live member list." : "Sign in to view CodyChat’s real online users."}
          </p>
        </div>
      )}
      <div className="border-t border-border p-3">
        <p className="text-[8px] font-bold uppercase text-muted-foreground">Profile preview</p>
        <div className="mt-2 rounded-md border border-dashed border-border px-3 py-3 text-center text-[9px] leading-4 text-muted-foreground">
          Select a member to view their profile.
        </div>
      </div>
    </aside>
  );
}

function GuestLoginDialog({ open, onOpenChange, onAuthenticated }: { open: boolean; onOpenChange: (open: boolean) => void; onAuthenticated: (nickname: string) => void }) {
  const [gender, setGender] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const data = new FormData(event.currentTarget);
    data.set("gender", gender);
    try {
      const response = await fetch("/api/chat/guest-login", { method: "POST", body: data });
      const result = (await response.json()) as { authenticated?: boolean; guest?: { nickname?: string }; error?: string };
      if (!response.ok || !result.authenticated || !result.guest?.nickname) {
        setError(result.error ?? "CodyChat could not complete the login.");
        return;
      }
      onAuthenticated(result.guest.nickname);
      onOpenChange(false);
    } catch {
      setError("CodyChat is unavailable. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm border-border bg-card">
        <DialogHeader>
          <DialogTitle>Continue as Guest</DialogTitle>
          <DialogDescription>Enter the details required by CodyChat.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="guest-nickname" className="text-xs font-semibold text-foreground">Nickname</label>
            <Input id="guest-nickname" name="nickname" autoComplete="nickname" maxLength={64} required />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Gender</label>
            <Select value={gender} onValueChange={setGender} required>
              <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Male</SelectItem>
                <SelectItem value="2">Female</SelectItem>
                <SelectItem value="3">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="guest-birth-date" className="text-xs font-semibold text-foreground">Birth date</label>
            <Input id="guest-birth-date" name="birthDate" type="date" required />
          </div>
          {error ? <p role="alert" className="text-xs text-destructive">{error}</p> : null}
          <Button type="submit" className="accent-button w-full" disabled={submitting || !gender}>
            {submitting ? "Connecting…" : "Continue as Guest"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ProfilePanel() {
  return (
    <aside className="premium-panel hidden h-full w-[224px] shrink-0 flex-col border-l border-border bg-sidebar xl:flex">
      <header className="flex h-[68px] items-center justify-between border-b border-border px-3.5">
        <p className="text-[10px] font-bold uppercase text-muted-foreground">Profile</p>
        <Button variant="ghost" size="icon" aria-label="Profile options" className="size-8 text-muted-foreground">
          <MoreHorizontal />
        </Button>
      </header>
      <div className="profile-glow flex flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="profile-ring relative mb-4 flex size-20 items-center justify-center rounded-full border-2 border-highlight/70 bg-highlight/10 shadow-highlight">
          <Users className="size-7 text-highlight" />
          <span className="absolute bottom-1 right-0 size-3.5 rounded-full border-2 border-sidebar bg-success" />
        </div>
        <h2 className="text-sm font-extrabold text-foreground">Member profile</h2>
        <p className="mt-1 text-[9px] text-muted-foreground">Select a real room member</p>
        <Button disabled className="accent-button mt-4 h-8 w-full text-[10px]">View profile</Button>
        <div className="mt-5 grid w-full grid-cols-3 border-y border-border py-3">
          {[
            ["—", "Posts"],
            ["—", "Friends"],
            ["—", "Level"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <p className="text-sm font-extrabold text-foreground">{value}</p>
              <p className="text-[10px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase text-muted-foreground">Today’s highlights</p>
          <span className="text-[10px] font-semibold text-primary">Preview</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {[Image, Flame, PenLine, Trophy].map((Icon, index) => (
            <div key={index} className={`highlight-tile highlight-tile-${index + 1} flex aspect-square items-center justify-center rounded-md border border-border bg-secondary`}>
              <Icon className="size-4" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function EmptyChat({ active }: { active: string }) {
  const isChat = active === "Chatrooms" || active === "Home";
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="premium-panel flex h-[68px] shrink-0 items-center justify-between border-b border-border bg-card/80 px-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-success shadow-brand" />
            <h1 className="truncate text-[13px] font-extrabold text-foreground">{isChat ? "Community Chat" : active}</h1>
          </div>
          <p className="mt-1 truncate text-xs text-muted-foreground">{isChat ? "Waiting for CodyChat connection" : "Yaarzo social space"}</p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Search conversation" className="text-muted-foreground">
            <Search />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Conversation options" className="text-muted-foreground">
            <MoreHorizontal />
          </Button>
        </div>
      </header>

      <div className="flex h-10 shrink-0 items-center gap-1.5 overflow-x-auto border-b border-border bg-card/70 px-3 scrollbar-none">
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-highlight">
          <Flame className="size-3.5" /> Trending
        </span>
        {["Delhi", "Mumbai", "Cricket", "Bollywood", "Travel", "Food", "Music"].map((topic) => (
           <Button key={topic} variant="outline" size="sm" className="topic-chip h-6 shrink-0 rounded-full border-border bg-secondary/55 px-2.5 text-[9px] text-muted-foreground hover:text-foreground">
            {topic}
          </Button>
        ))}
      </div>

      <main className="chat-canvas flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-6 py-10">
        <div className="empty-state max-w-xs text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-xl border border-primary/45 bg-primary/10 text-primary shadow-brand">
            {isChat ? <MessageCircle className="size-6" /> : <HeartHandshake className="size-6" />}
          </div>
          <h2 className="text-base font-extrabold text-foreground">{isChat ? "Your conversations will appear here" : `${active} is coming to Yaarzo`}</h2>
          <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
            {isChat
              ? "No sample messages were added. Your existing rooms and chat history can be connected in the backend phase."
              : "This is a navigation preview only. No data or activity is being created for this section."}
          </p>
        </div>
      </main>

      <footer className="premium-panel shrink-0 border-t border-border bg-card/90 p-2.5">
        <div className="mx-auto flex max-w-4xl items-end gap-1.5 rounded-lg border border-border bg-surface-raised p-1.5 shadow-brand focus-within:border-primary/60">
          <Button variant="ghost" size="icon" disabled aria-label="Attach a file" className="shrink-0 text-muted-foreground">
            <Paperclip />
          </Button>
          <textarea
            disabled
            aria-label="Message"
            placeholder="Connect CodyChat to send a message"
            rows={1}
            className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-1 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
          />
          <Button variant="ghost" size="icon" disabled aria-label="Add media" className="hidden shrink-0 text-muted-foreground sm:inline-flex">
            <Image />
          </Button>
          <Button size="icon" disabled aria-label="Send message" className="accent-button shrink-0">
            <Send />
          </Button>
        </div>
      </footer>
    </div>
  );
}

export function YaarzoChat() {
  const [active, setActive] = useState("Chatrooms");
  const [leftOpen, setLeftOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(false);
  const [guestName, setGuestName] = useState<string>();
  const [guestDialogOpen, setGuestDialogOpen] = useState(false);
  const [members, setMembers] = useState<CodyMember[]>([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [theme, setTheme] = useState<YaarzoTheme>("glass");
  const [appearance, setAppearance] = useState<Appearance>("dark");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("yaarzo-theme");
    const savedAppearance = window.localStorage.getItem("yaarzo-appearance");
    if (savedTheme === "glass" || savedTheme === "cyber" || savedTheme === "neon" || savedTheme === "black") setTheme(savedTheme);
    if (savedAppearance === "light" || savedAppearance === "dark") setAppearance(savedAppearance);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark", "theme-glass", "theme-cyber", "theme-neon", "theme-black");
    root.classList.add(appearance, `theme-${theme}`);
    root.style.colorScheme = appearance;
  }, [appearance, theme]);

  const changeTheme = (nextTheme: YaarzoTheme) => {
    setTheme(nextTheme);
    window.localStorage.setItem("yaarzo-theme", nextTheme);
  };

  const changeAppearance = (nextAppearance: Appearance) => {
    setAppearance(nextAppearance);
    window.localStorage.setItem("yaarzo-appearance", nextAppearance);
  };

  const loadMembers = useCallback(async () => {
    if (!guestName) {
      setMembers([]);
      return;
    }
    setMembersLoading(true);
    try {
      const response = await fetch("/api/chat/members", { cache: "no-store" });
      if (response.status === 401) {
        setGuestName(undefined);
        setMembers([]);
        return;
      }
      const result = (await response.json()) as { members?: CodyMember[] };
      if (response.ok && Array.isArray(result.members)) setMembers(result.members);
    } finally {
      setMembersLoading(false);
    }
  }, [guestName]);

  useEffect(() => {
    let activeRequest = true;
    void fetch("/api/chat/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((result: { authenticated?: boolean; guest?: { nickname?: string } }) => {
        if (activeRequest && result.authenticated && result.guest?.nickname) setGuestName(result.guest.nickname);
      })
      .catch(() => undefined);
    return () => { activeRequest = false; };
  }, []);

  useEffect(() => {
    if (!guestName) return;
    void loadMembers();
    const interval = window.setInterval(() => void loadMembers(), 30000);
    return () => window.clearInterval(interval);
  }, [guestName, loadMembers]);

  const logout = async () => {
    await fetch("/api/chat/logout", { method: "POST" }).catch(() => undefined);
    setGuestName(undefined);
    setMembers([]);
  };

  const selectNavigation = (label: string) => {
    setActive(label);
    setLeftOpen(false);
  };

  return (
    <div className={`${appearance} theme-${theme} h-dvh overflow-hidden bg-background text-foreground transition-colors duration-200`}>
      <div className="flex h-full">
        <LeftSidebar active={active} onSelect={selectNavigation} guestName={guestName} onGuestLogin={() => setGuestDialogOpen(true)} onLogout={logout} theme={theme} onThemeChange={changeTheme} appearance={appearance} onAppearanceChange={changeAppearance} />

        <section className="flex min-w-0 flex-1 flex-col bg-background">
          <div className="premium-panel grid h-14 shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-b border-border bg-card px-2.5 lg:hidden">
            <Button variant="ghost" size="icon" onClick={() => setLeftOpen(true)} aria-label="Open navigation">
              <Menu />
            </Button>
            <div className="flex min-w-0 items-center justify-center gap-2 font-display font-extrabold">
              <HeartHandshake className="size-5 text-highlight" /> Yaarzo
            </div>
            <div className="flex items-center gap-0.5"><ThemePicker compact value={theme} onChange={changeTheme} /><AppearanceToggle value={appearance} onChange={changeAppearance} /><Button variant="ghost" size="icon" onClick={() => setMembersOpen(true)} aria-label="Open room members"><Users /></Button></div>
          </div>
          <EmptyChat active={active} />
        </section>

        <MembersPanel members={members} loading={membersLoading} />
        <ProfilePanel />
      </div>

      {leftOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-overlay" onClick={() => setLeftOpen(false)} aria-hidden="true" />
          <div className="relative h-full max-w-[86vw] shadow-2xl">
            <LeftSidebar active={active} onSelect={selectNavigation} guestName={guestName} onGuestLogin={() => setGuestDialogOpen(true)} onLogout={logout} mobile onClose={() => setLeftOpen(false)} theme={theme} onThemeChange={changeTheme} appearance={appearance} onAppearanceChange={changeAppearance} />
          </div>
        </div>
      ) : null}

      {membersOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end xl:hidden">
          <div className="absolute inset-0 bg-overlay" onClick={() => setMembersOpen(false)} aria-hidden="true" />
          <div className="relative h-full max-w-[88vw] shadow-2xl">
            <MembersPanel members={members} loading={membersLoading} mobile onClose={() => setMembersOpen(false)} />
          </div>
        </div>
      ) : null}
      <GuestLoginDialog open={guestDialogOpen} onOpenChange={setGuestDialogOpen} onAuthenticated={setGuestName} />
    </div>
  );
}