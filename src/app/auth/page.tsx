import { Suspense } from "react";
import { AuthPanel } from "@/features/auth";

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <AuthPanel />
    </Suspense>
  );
}
