"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Search, CheckCircle2, AlertCircle, ListChecks } from "lucide-react";
import { formatDateTime } from "@/utils/formatDate";

interface VerifyResult {
  uuid: string;
  activity_name: string;
  voted_at: string;
  selections: string[];
}

export default function VerifyPage() {
  const [uuid, setUuid] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<VerifyResult | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uuid.trim()) {
      setError("請輸入投票憑證 UUID");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `/api/verify/${encodeURIComponent(uuid.trim())}`,
      );
      const data = await response.json();

      if (!data.success) {
        if (response.status === 404) {
          setError("查無此 UUID 投票記錄");
        } else if (response.status === 400) {
          setError("UUID 格式或參數錯誤");
        } else {
          setError(data.error || "查詢失敗");
        }
      } else {
        setResult(data.data);
      }
    } catch {
      setError("查詢時發生錯誤");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="page-container flex-1 py-8 md:py-10">
        <div className="mx-auto max-w-[680px]">
          <div className="mb-6">
            <h1 className="font-feature-wordmark text-[22px] font-semibold leading-[1.35] text-text-primary">
              公開驗票查詢
            </h1>
            <p className="mt-1 text-[14px] text-text-tertiary">
              輸入投票完成後取得的 UUID 憑證，確認選票是否已正確紀錄。
            </p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>憑證查詢</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-5">
              <form onSubmit={handleVerify} className="space-y-2">
                <Label htmlFor="verify-uuid">投票憑證 UUID</Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    id="verify-uuid"
                    value={uuid}
                    onChange={(e) => {
                      setUuid(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="例如：550e8400-e29b-41d4-a716-446655440000"
                    className="font-code-zero flex-1"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "verify-error" : undefined}
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="h-11 sm:h-9 sm:shrink-0"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    {loading ? "查詢中..." : "查詢"}
                  </Button>
                </div>
                {error && (
                  <p
                    id="verify-error"
                    role="alert"
                    className="flex items-center gap-1.5 pt-1 text-[14px] text-danger-text"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                )}
              </form>
            </CardContent>
          </Card>

          {result && (
            <Card>
              <CardHeader className="border-b border-border bg-surface-sunken">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-success-text">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>已找到投票紀錄</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-5 text-[15px]">
                <dl className="space-y-3">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <dt className="text-[14px] text-text-tertiary">投票活動</dt>
                    <dd className="font-medium text-text-primary">
                      {result.activity_name}
                    </dd>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1">
                    <dt className="text-[14px] text-text-tertiary">
                      投票憑證 UUID
                    </dt>
                    <dd className="font-code-zero break-all rounded-md bg-surface-sunken px-3 py-2 text-[14px] text-text-primary">
                      {result.uuid}
                    </dd>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <dt className="text-[14px] text-text-tertiary">投票時間</dt>
                    <dd className="tabular-nums text-[14px] text-text-primary">
                      {formatDateTime(result.voted_at)}
                    </dd>
                  </div>
                </dl>

                <Separator />

                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[14px] font-medium text-text-primary">
                    <ListChecks
                      className="h-4 w-4 text-text-tertiary"
                      aria-hidden="true"
                    />
                    投票內容
                  </p>
                  <ul className="space-y-1.5 text-[14px] text-text-secondary">
                    {result.selections.map((selection) => (
                      <li
                        key={`${result.uuid}-${selection}`}
                        className="rounded-md bg-surface-sunken px-3 py-2"
                      >
                        {selection}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
