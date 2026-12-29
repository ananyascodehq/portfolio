import ProfileFolder from "./ProfileFolder";
import SectionHeader from "./ui/SectionHeader";

async function fetchRepoCount(): Promise<number | undefined> {
  try {
    const res = await fetch("https://api.github.com/users/ananyascodehq", { next: { revalidate: 3600 } });
    if (!res.ok) return undefined;
    return (await res.json()).public_repos;
  } catch {
    return undefined;
  }
}

export default async function Profiles() {
  const repos = await fetchRepoCount();

  return (
    <section id="profiles" className="pt-16 md:pt-24 pb-16 md:pb-24 px-6 md:px-12 w-full bg-[#FAFAFA] text-[#0A0A0A] relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title={
            <>
              Take a look <br />
              <span className="font-serif italic font-normal">inside.</span>
            </>
          }
          theme="light"
          size="lg"
        />
        <ProfileFolder repos={repos} />
      </div>
    </section>
  );
}
