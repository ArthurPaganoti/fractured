import { Caption } from "@/components/ui/Caption";
import { Panel } from "@/components/ui/Panel";
import { PanelTitle } from "@/components/ui/PanelTitle";
import { getProfile } from "@/lib/content/loader";

export async function IntroSection() {
  const { metadata: profile, Content } = await getProfile();

  return (
    <Panel aria-labelledby="intro-title" className="flex flex-col gap-6 p-gutter">
      <Caption tone="crimson">{profile.location}</Caption>
      <PanelTitle id="intro-title">{profile.name}</PanelTitle>
      <p className="max-w-reading text-lead font-extrabold">{profile.headline}</p>
      <div className="flex flex-col gap-4">
        <Content />
      </div>
    </Panel>
  );
}
