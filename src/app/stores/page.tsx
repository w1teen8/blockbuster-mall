import { Suspense } from "react";
import { StoresScreen } from "@/components/stores/StoresScreen";

export default function StoresPage() {
  return (
    <Suspense fallback={null}>
      <StoresScreen />
    </Suspense>
  );
}
