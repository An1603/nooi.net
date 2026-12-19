import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import IdentityClient from "./IdentityClient";

export const dynamic = "force-dynamic";

export default async function IdentityPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "full_name, public_slug, public_bio, public_headline, public_avatar_url, public_website, public_social_links, public_skills, public_is_visible, ref_code"
    )
    .eq("user_id", user.id)
    .maybeSingle();

  return (
    <IdentityClient
      userId={user.id}
      publicProfile={
        profile
          ? {
              full_name: profile.full_name ?? "",
              public_slug: profile.public_slug,
              public_bio: profile.public_bio,
              public_headline: profile.public_headline,
              public_avatar_url: profile.public_avatar_url,
              public_website: profile.public_website,
              public_social_links: (profile.public_social_links as Record<string, string> | null) ?? null,
              public_skills: profile.public_skills,
              public_is_visible: profile.public_is_visible,
              ref_code: profile.ref_code,
            }
          : null
      }
    />
  );
}
