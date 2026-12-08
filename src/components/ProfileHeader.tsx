import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-28 w-28 overflow-hidden rounded-full bg-emerald-100 ring-4 ring-white shadow-md sm:h-32 sm:w-32 dark:bg-emerald-900 dark:ring-neutral-800">
        {profile.imageUrl ? (
          <Image
            src={profile.imageUrl}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="128px"
            className="object-cover"
            priority
          />
        ) : (
          <span
            aria-hidden
            className="flex h-full w-full items-center justify-center text-4xl font-bold text-emerald-700 dark:text-emerald-200"
          >
            {profile.name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-5 text-xl font-bold sm:text-2xl">{profile.name}</h1>
      <p className="mt-2 text-sm text-neutral-600 sm:text-base dark:text-neutral-400">
        {profile.bio}
      </p>
    </header>
  );
}
