import { Contact } from "@/components/sections/Contact";
import { getProfile } from "@/lib/content";

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div className="pt-24">
      <Contact profile={profile} />
    </div>
  );
}
