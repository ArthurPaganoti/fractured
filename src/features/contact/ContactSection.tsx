import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/icons/Icon";
import type { IconName } from "@/icons/registry";
import { getProfile } from "@/lib/content/loader";

type ContactChannel = {
  label: string;
  detail: string;
  href: string;
  icon: IconName;
};

export async function ContactSection() {
  const { metadata: profile } = await getProfile();
  const channels: ContactChannel[] = [
    {
      label: "E-mail",
      detail: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: "mail",
    },
    {
      label: "LinkedIn",
      detail: profile.name,
      href: profile.contact.linkedin,
      icon: "linkedin",
    },
    {
      label: "GitHub",
      detail: profile.name,
      href: profile.contact.github,
      icon: "github",
    },
  ];

  return (
    <section aria-labelledby="contact" className="flex scroll-mt-gutter flex-col gap-gutter">
      <SectionHeading id="contact" title="Contato" caption="Vamos conversar" />
      <Panel tone="ink" aria-label="Canais de contato" className="p-gutter">
        <ul className="grid gap-gutter md:grid-cols-3">
          {channels.map((channel) => (
            <li key={channel.label} className="flex">
              <a
                href={channel.href}
                className="group flex w-full items-center gap-4 border-3 border-paper p-4 transition-colors hover:bg-paper hover:text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson motion-reduce:transition-none"
              >
                <Icon name={channel.icon} className="size-8 shrink-0" />
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-lead uppercase">{channel.label}</span>
                  <span className="text-caption break-all">{channel.detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </section>
  );
}
