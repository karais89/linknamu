import Image from "next/image";
import type { ProfileData } from "@/types";

export default function Profile({ name, bio, avatarUrl }: ProfileData) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-full ring-2 ring-black/5 sm:h-28 sm:w-28 dark:ring-white/10">
        {/* 로컬 SVG 플레이스홀더이므로 이미지 최적화 파이프라인을 거치지 않도록 unoptimized 처리 */}
        <Image
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          fill
          sizes="112px"
          priority
          unoptimized
          className="object-cover"
        />
      </div>
      <h1 className="text-xl font-bold text-foreground sm:text-2xl">{name}</h1>
      <p className="text-sm text-neutral-600 sm:text-base dark:text-neutral-400">{bio}</p>
    </div>
  );
}
