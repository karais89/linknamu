import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";
import DarkModeToggle from "@/components/DarkModeToggle";
import { profile, links } from "@/lib/links";

export default function Home() {
  return (
    <main className="relative isolate mx-auto flex min-h-screen w-full max-w-[420px] flex-col items-center gap-10 overflow-hidden px-6 py-12 sm:py-20">
      {/* 은은한 컬러 블러 — 글래스 카드에 깊이감을 더하는 배경 장식 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-amber-200/40 blur-3xl dark:bg-amber-500/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl dark:bg-orange-500/10"
      />

      <div className="flex w-full justify-end">
        <DarkModeToggle />
      </div>
      <Profile {...profile} />
      <LinkList links={links} />
    </main>
  );
}
