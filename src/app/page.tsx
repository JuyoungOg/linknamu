import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center gap-8 px-5 py-12 sm:py-16">
      <ProfileHeader profile={profile} />
      <LinkList links={links} />
    </main>
  );
}
