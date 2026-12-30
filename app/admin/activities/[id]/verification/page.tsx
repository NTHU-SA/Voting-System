"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loading } from "@/components/ui/loader";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Download,
  ListChecks,
  Info,
} from "lucide-react";
import { useAdminAccess } from "@/hooks";
import { formatDateTime } from "@/utils/formatDate";

interface VerificationData {
  activity_id: string;
  activity_name: string;
  total_votes: number;
  voted_tokens: {
    uuid: string;
    voted_at: string;
    selections: string[];
  }[];
}

function VerificationPageContent() {
  const params = useParams();
  const activityId = params.id as string;

  const [data, setData] = useState<VerificationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchToken, setSearchToken] = useState("");
  const [searchResult, setSearchResult] = useState<
    "found" | "not-found" | null
  >(null);

  const fetchVerificationData = async () => {
    try {
      const response = await fetch(
        `/api/activities/${activityId}/verification`,
        {
          credentials: "include",
        },
      );
      const result = await response.json();

      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error || "無法載入驗證資料");
      }
    } catch (err) {
      console.error("Error fetching verification data:", err);
      setError("載入驗證資料時發生錯誤");
    } finally {
      setLoading(false);
    }
  };

  useAdminAccess(() => {
    fetchVerificationData();
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !searchToken.trim()) {
      setSearchResult(null);
      return;
    }

    const found = data.voted_tokens.some(
      (token) => token.uuid.toLowerCase() === searchToken.trim().toLowerCase(),
    );
    setSearchResult(found ? "found" : "not-found");
  };

  const handleDownloadCSV = () => {
    if (!data) return;

    const csvContent = [
      ["投票憑證 UUID", "投票時間", "投票內容"],
      ...data.voted_tokens.map((token) => [
        token.uuid,
        formatDateTime(token.voted_at),
        token.selections.join(" / "),
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `voting_verification_${activityId}_${Date.now()}.csv`,
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex-1 py-12">
          <Loading text="載入驗證資料中..." />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex-1 py-8">
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg bg-surface-sunken px-4 py-4 text-[14px] text-danger-text"
          >
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="text-text-secondary">{error || "無法載入驗證資料"}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="page-container flex-1 py-8 md:py-10">
        <div className="mb-6">
          <Button variant="secondary" asChild>
            <Link href={`/admin/activities/${activityId}`}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              返回活動管理
            </Link>
          </Button>
        </div>

        {/* Overview Card */}
        <Card className="mb-6">
          <CardHeader>
            <h1 className="font-feature-wordmark text-[22px] font-semibold text-text-primary">
              投票驗證
            </h1>
            <CardDescription>驗證投票憑證 UUID 是否已投票</CardDescription>
          </CardHeader>
          <Separator />
          <CardContent className="pt-5">
            <div className="mb-5 flex items-center justify-between gap-4 rounded-lg bg-surface-sunken px-4 py-3">
              <div>
                <p className="text-[13px] text-text-tertiary">總投票數</p>
                <p className="tabular-nums text-[28px] font-semibold leading-tight text-text-primary">
                  {data.total_votes}
                </p>
              </div>
              <Button onClick={handleDownloadCSV} variant="secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                下載 CSV
              </Button>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  type="text"
                  placeholder="輸入投票憑證 UUID 進行查詢..."
                  aria-label="投票憑證 UUID"
                  value={searchToken}
                  onChange={(e) => {
                    setSearchToken(e.target.value);
                    setSearchResult(null);
                  }}
                  className="font-code-zero flex-1"
                />
                <Button type="submit" className="h-11 sm:h-9">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  查詢
                </Button>
              </div>

              {/* Search Result */}
              {searchResult && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg bg-surface-sunken px-4 py-3 text-[14px]"
                >
                  {searchResult === "found" ? (
                    <>
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-success-text"
                        aria-hidden="true"
                      />
                      <p className="font-medium text-text-primary">
                        此 UUID 已投票，投票已被成功記錄。
                      </p>
                    </>
                  ) : (
                    <>
                      <XCircle
                        className="h-5 w-5 shrink-0 text-danger-text"
                        aria-hidden="true"
                      />
                      <p className="font-medium text-text-primary">
                        找不到此 UUID 的投票記錄。
                      </p>
                    </>
                  )}
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Voted Tokens List */}
        <Card>
          <CardHeader>
            <CardTitle>已投票憑證列表</CardTitle>
            <CardDescription>
              顯示所有已投票的憑證 UUID（匿名化）
            </CardDescription>
          </CardHeader>
          <Separator />
          <CardContent className="pt-5">
            {data.voted_tokens.length > 0 ? (
              <div className="max-h-[600px] space-y-2.5 overflow-y-auto">
                {data.voted_tokens.map((token, index) => (
                  <div
                    key={token.uuid}
                    className="rounded-md border border-border bg-surface p-3 text-[14px]"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-sunken text-[12px] font-medium text-text-secondary">
                          {index + 1}
                        </span>
                        <code className="font-code-zero truncate rounded-sm bg-surface-sunken px-2 py-0.5 text-[13px] text-text-primary">
                          {token.uuid}
                        </code>
                      </div>
                      <span className="tabular-nums shrink-0 text-[13px] text-text-tertiary">
                        {formatDateTime(token.voted_at)}
                      </span>
                    </div>
                    <div className="mt-2.5 rounded-md bg-surface-sunken p-2.5">
                      <p className="mb-1 flex items-center gap-1.5 text-[12px] font-medium text-text-tertiary">
                        <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                        投票內容
                      </p>
                      <ul className="space-y-1 text-[13px] text-text-secondary">
                        {token.selections.map((selection, selectionIndex) => (
                          <li key={`${token.uuid}-${selectionIndex}`}>
                            {selection}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-[14px] text-text-tertiary">
                尚無投票記錄
              </p>
            )}
          </CardContent>
        </Card>

        {/* Info Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-lg bg-surface-sunken px-4 py-4 text-[14px] text-text-secondary">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-info-text"
            aria-hidden="true"
          />
          <div>
            <p className="mb-1.5 font-semibold text-text-primary">
              關於投票驗證
            </p>
            <ul className="list-inside list-disc space-y-1">
              <li>每個投票者在完成投票後會獲得唯一的 UUID 憑證</li>
              <li>投票者可使用此憑證驗證其投票是否被正確記錄</li>
              <li>UUID 與投票者身份完全分離，確保匿名性</li>
              <li>管理員可檢視匿名投票內容，但無法對應至個人身份</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function VerificationPage() {
  return <VerificationPageContent />;
}
