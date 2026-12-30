"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loading } from "@/components/ui/loader";

function LoginContent() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  useEffect(() => {
    // Auto-redirect to OAuth login
    window.location.href =
      "/api/auth/login" +
      (redirect ? `?redirect=${encodeURIComponent(redirect)}` : "");
  }, [redirect]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="font-feature-wordmark text-[22px] font-semibold">
          登入系統
        </CardTitle>
      </CardHeader>
      <CardContent className="py-10">
        <Loading text="正在導向校務資訊系統登入..." />
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Suspense fallback={<Loading text="載入中..." />}>
        <LoginContent />
      </Suspense>
    </div>
  );
}
