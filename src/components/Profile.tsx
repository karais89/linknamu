import Image from "next/image";
import type { ProfileData } from "@/types";

export default function Profile({ name, bio, avatarUrl }: ProfileData) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="relative">
        {/* 사진 뒤 은은한 컬러 글로우로 입체감 부여 */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-amber-200/70 to-orange-100/30 blur-xl dark:from-amber-500/20 dark:to-orange-500/10"
        />
        <div className="relative h-28 w-28 overflow-hidden rounded-full ring-4 ring-white/80 shadow-[0_10px_30px_-8px_rgba(194,120,58,0.35)] sm:h-32 sm:w-32 dark:ring-white/10 dark:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)]">
          {/* 외부 플레이스홀더/로컬 SVG 등 다양한 출처를 도메인 설정 없이 바로 쓰기 위해 unoptimized 처리 */}
          <Image
            src={avatarUrl}
            alt={`${name} 프로필 사진`}
            fill
            sizes="128px"
            priority
            unoptimized
            className="object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px]">{name}</h1>
        <p className="mx-auto max-w-[280px] text-sm leading-relaxed text-muted sm:text-base">{bio}</p>
      </div>
    </div>
  );
}
