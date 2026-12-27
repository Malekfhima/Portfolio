import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/hardware-ui";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  const { lang, t } = await getPageLocale(props);
  return pageMetadata(lang, "/contact", t.contact.metaTitle, t.contact.metaDescription);
}

export default async function ContactPage(props: LangParams) {
  const { t } = await getPageLocale(props);
  const c = t.contact;
  return (
    <>
      <PageHeader code={c.code} title={c.title}>{c.intro}</PageHeader>
      <div className="shell grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <ContactForm />
        <aside className="panel self-start">
          <p className="label">{c.other}</p>
          <SocialLinks className="mt-3 flex-col" />
          {profile.email && <p className="mt-2 break-all font-mono text-sm"><bdi dir="ltr">{profile.email}</bdi></p>}
          <p className="mt-4 text-sm text-mist">{c.privacy}</p>
        </aside>
      </div>
    </>
  );
}
