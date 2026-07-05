"use client";

import type { NavItemId } from "@/lib/types";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { OfficeDilemmas } from "@/components/features/office-dilemmas/OfficeDilemmas";
import { CorporateToneTranslator } from "@/components/features/tone-translator/CorporateToneTranslator";
import { IncognitoArcade } from "@/components/features/incognito-arcade/IncognitoArcade";

function FeatureContent({ activeItem }: { activeItem: NavItemId }) {
  switch (activeItem) {
    case "dilemmas":
      return <OfficeDilemmas />;
    case "translator":
      return <CorporateToneTranslator />;
    case "arcade":
      return <IncognitoArcade />;
    default:
      return null;
  }
}

export function Dashboard() {
  return (
    <DashboardLayout>
      {(activeItem) => <FeatureContent activeItem={activeItem} />}
    </DashboardLayout>
  );
}
