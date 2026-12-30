"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Download,
  Home,
  Copy,
  Check,
  User,
  Trash2,
  Info,
} from "lucide-react";
import {
  loadVotingHistory,
  clearVotingHistory,
  removeVoteRecordByToken,
} from "@/lib/votingHistory";
import { VotingHistory } from "@/types";
import { useUser } from "@/hooks";
import { API_CONSTANTS } from "@/lib/constants";

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function CertificatePage() {
  const router = useRouter();
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [savedHistory, setSavedHistory] = useState<VotingHistory | null>(null);
  const votingHistory =
    savedHistory ?? (isHydrated ? loadVotingHistory() : null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const { user: userInfo } = useUser();

  const handleCopyToken = (token: string, index: number) => {
    void navigator.clipboard.writeText(token);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleClearHistory = () => {
    if (window.confirm(API_CONSTANTS.MESSAGES.CONFIRM_CLEAR_ALL_HISTORY)) {
      clearVotingHistory();
      setSavedHistory({ votedActivityIds: [], votes: [] });
    }
  };

  const handleRemoveVote = (token: string, activityName: string) => {
    if (
      window.confirm(API_CONSTANTS.MESSAGES.CONFIRM_REMOVE_VOTE(activityName))
    ) {
      const updatedHistory = removeVoteRecordByToken(token);
      setSavedHistory(updatedHistory);
    }
  };

  if (!votingHistory || votingHistory.votes.length === 0) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex-1 py-10">
          <div className="mx-auto max-w-[680px]">
            <Card>
              <CardContent className="py-16 text-center">
                <h1 className="font-feature-wordmark mb-2 text-[22px] font-semibold text-text-primary">
                  尚無投票記錄
                </h1>
                <p className="mb-6 text-[15px] text-text-tertiary">
                  您還沒有參與任何投票活動
                </p>
                <Button onClick={() => router.push("/vote")}>前往投票</Button>
              </CardContent>
            </Card>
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
        <div className="mx-auto max-w-[800px]">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-success-text">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-[24px] font-medium leading-[1.35] text-text-primary md:text-[28px]">
              投票完成證明
            </h1>
            <p className="mt-1 text-[15px] text-text-tertiary">
              感謝您的參與，以下是您的投票證明記錄
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 min-[521px]:flex-row print:hidden">
              <Button onClick={handlePrint}>
                <Download className="h-4 w-4" aria-hidden="true" />
                列印 / 儲存 PDF
              </Button>
              <Button
                variant="destructive"
                onClick={handleClearHistory}
                aria-label="清除所有投票記錄"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                清除所有記錄
              </Button>
            </div>
          </div>

          {/* User Info Section */}
          {userInfo && (
            <Card className="mb-6">
              <CardContent className="flex flex-row items-center justify-center gap-6 py-5 sm:gap-12">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-sunken text-text-secondary">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="text-left">
                    <p className="text-[12px] text-text-tertiary">姓名</p>
                    <p className="text-[15px] font-semibold text-text-primary">
                      {userInfo.name}
                    </p>
                  </div>
                </div>
                <div className="h-9 w-px bg-border" aria-hidden="true" />
                <div className="text-left">
                  <p className="text-[12px] text-text-tertiary">學號</p>
                  <p className="font-code-zero text-[16px] font-semibold text-text-primary">
                    {userInfo.student_id}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Completion Certificate Card */}
          <Card className="mb-6">
            <CardHeader className="border-b border-border bg-surface-sunken">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-[17px]">投票證明總覽</CardTitle>
                <Badge variant="outline" className="tabular-nums">
                  共 {votingHistory.votes.length} 項投票
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              <div className="space-y-4">
                {votingHistory.votes.map((vote, index) => (
                  <div
                    key={vote.token}
                    className="rounded-lg border border-border bg-surface p-4"
                  >
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-success-text"
                            aria-hidden="true"
                          />
                          <h2 className="text-[16px] font-semibold text-text-primary">
                            {vote.activityName}
                          </h2>
                        </div>
                        <p className="text-[14px] text-text-secondary">
                          <span>學號：</span>
                          <span className="font-code-zero">{vote.studentId}</span>
                        </p>
                        <p className="tabular-nums text-[14px] text-text-tertiary">
                          投票時間：
                          {new Date(vote.timestamp).toLocaleString("zh-TW", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <Badge variant="secondary" className="tabular-nums">
                          #{index + 1}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            handleRemoveVote(vote.token, vote.activityName)
                          }
                          className="h-8 w-8 p-0 text-danger-text hover:bg-surface-hover hover:text-danger-text print:hidden"
                          title="刪除此投票記錄"
                          aria-label={`刪除 ${vote.activityName} 投票記錄`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>

                    <div className="rounded-md bg-surface-sunken p-3">
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <p className="text-[12px] font-medium text-text-tertiary">
                          投票證明 UUID
                        </p>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleCopyToken(vote.token, index)}
                          className="h-7 px-2 text-[13px] print:hidden"
                        >
                          {copiedIndex === index ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-success-text"
                                aria-hidden="true"
                              />
                              已複製
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              複製
                            </>
                          )}
                        </Button>
                      </div>
                      <div className="font-code-zero break-all text-[14px] text-text-primary">
                        {vote.token}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Important Notice */}
          <div className="mb-6 flex items-start gap-3 rounded-lg bg-surface-sunken px-4 py-4 text-[14px] text-text-secondary">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-info-text"
              aria-hidden="true"
            />
            <div>
              <h3 className="mb-2 font-semibold text-text-primary">重要提醒</h3>
              <ul className="list-inside list-disc space-y-1 text-text-secondary">
                <li>
                  請截圖或列印保存此頁面作為投票完成證明（可用於期末慰問會等活動）。
                </li>
                <li>每個 UUID 都是您投票的唯一證明，請妥善保存。</li>
                <li>
                  投票記錄儲存在您的瀏覽器本地，清除瀏覽器資料可能會遺失記錄。
                </li>
                <li>
                  您可以使用「清除所有記錄」移除本地 UUID 憑證，此操作不會影響伺服器上的投票結果。
                </li>
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row print:hidden">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => router.push("/")}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              返回首頁
            </Button>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => router.push("/vote")}
            >
              前往投票
            </Button>
          </div>

          {/* Print Footer */}
          <div className="mt-10 hidden text-center text-[13px] text-text-tertiary print:block">
            <p>國立清華大學學生會投票系統</p>
            <p className="tabular-nums">
              列印時間：{new Date().toLocaleString("zh-TW")}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
