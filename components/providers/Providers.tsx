"use client";

import { useLenis } from "@/hooks/useLenis";
import { LoadingProvider } from "@/hooks/useLoading";
import { ThemedSplashCursor } from "@/components/ui/ThemedSplashCursor";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { PersonalCLI } from "@/components/ui/PersonalCLI";
import { PersonalChatbot } from "@/components/ui/PersonalChatbot";
import { ResumeUpdater } from "@/components/ui/ResumeUpdater";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LoadingProvider>
      <ProvidersInner>{children}</ProvidersInner>
    </LoadingProvider>
  );
}

function ProvidersInner({ children }: { children: React.ReactNode }) {
  useLenis();

  return (
    <>
      <LoadingScreen />
      <NoiseOverlay />
      <ThemedSplashCursor />
      {children}
      <PersonalCLI />
      <PersonalChatbot />
      <ResumeUpdater />
    </>
  );
}
