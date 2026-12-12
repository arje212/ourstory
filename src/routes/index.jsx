import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/AuthContext";
import { useStory } from "@/lib/useStory";
import OpeningLetter from "@/components/experience/OpeningLetter";
import Hero from "@/components/experience/Hero";
import LoveDashboard from "@/components/experience/LoveDashboard";
import Timeline from "@/components/experience/Timeline";
import OpenWhen from "@/components/experience/OpenWhen";
import Gallery from "@/components/experience/Gallery";
import DistanceSection from "@/components/experience/DistanceSection";
import Finale from "@/components/experience/Finale";
import Footer from "@/components/experience/Footer";
import MusicPlayer from "@/components/experience/MusicPlayer";
import CursorGlow from "@/components/experience/CursorGlow";
import FireworksCanvas from "@/components/experience/FireworksCanvas";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Thousand Miles, One Heart" },
      {
        name: "description",
        content:
          "Two countries. Two hearts. One love story. A little place on the internet where it is always just us.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const story = useStory();
  const { user, isLoadingAuth } = useAuth();
  const isAdmin = !isLoadingAuth && user?.role === "admin";

  const [entered, setEntered] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  return (
    <main className="relative min-h-screen bg-background">
      <CursorGlow />
      <Hero story={story} />
      <LoveDashboard story={story} isAdmin={isAdmin} />
      <Timeline story={story} isAdmin={isAdmin} />
      <OpenWhen story={story} isAdmin={isAdmin} />
      <Gallery story={story} isAdmin={isAdmin} />
      <DistanceSection story={story} />
      <Finale story={story} />
      <Footer story={story} isAdmin={isAdmin} />

      <MusicPlayer
        title={story.media.musicTitle}
        src={story.media.musicUrl}
        startSignal={entered ? 1 : 0}
      />

      <OpeningLetter
        story={story}
        onOpen={() => setBurstKey((key) => key + 1)}
        onEnter={() => setEntered(true)}
      />

      {burstKey > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[70]">
          <FireworksCanvas
            variant="burst"
            runKey={burstKey}
            className="h-full w-full"
            onComplete={() => setBurstKey(0)}
          />
        </div>
      )}
    </main>
  );
}