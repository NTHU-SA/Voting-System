"use client";

import { useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { getVotedActivityIds } from "@/lib/votingHistory";
import { useActivities, useUser } from "@/hooks";

export default function CompletionPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const activityId = params.id as string;
  const voteToken = searchParams.get("token") || "";
  const activityName = searchParams.get("name") || "";
  const votedActivityIds = useMemo(() => getVotedActivityIds(), []);

  const { user } = useUser();
  const { activities: allActivities } = useActivities();

  // Find next unvoted activity
  const nextActivity = allActivities.find(
    (act) => act._id !== activityId && !votedActivityIds.includes(act._id),
  );
  const allVoted =
    allActivities.length > 0 &&
    allActivities.every((act) => votedActivityIds.includes(act._id));

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="page-container flex-1 py-8 md:py-10">
        <div className="mx-auto max-w-[680px]">
          {/* Success Icon and Title */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-success-text">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-feature-wordmark mb-2 text-[22px] font-semibold leading-[1.35] text-text-primary">
              投票成功
            </h1>
            <p className="text-[15px] text-text-secondary">
              感謝您的參與，您的投票已成功送出。
            </p>
          </div>

          {/* Activity Info */}
          {activityName && (
            <Card className="mb-4">
              <CardContent className="py-4 text-center">
                <p className="text-[13px] text-text-tertiary">投票活動</p>
                <p className="mt-0.5 text-[16px] font-semibold text-text-primary">
                  {activityName}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Voter Information Card */}
          {user && (
            <Card className="mb-4">
              <CardHeader className="pb-3">
                <CardTitle>投票人資訊</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between rounded-md bg-surface-sunken px-3 py-2.5">
                  <span className="text-[14px] text-text-tertiary">學號</span>
                  <span className="font-code-zero text-[15px] font-medium text-text-primary">
                    {user.student_id}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-md bg-surface-sunken px-3 py-2.5">
                  <span className="text-[14px] text-text-tertiary">姓名</span>
                  <span className="text-[15px] font-medium text-text-primary">
                    {user.name}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* UUID Certificate Card */}
          {voteToken && (
            <Card className="mb-6">
              <CardHeader className="pb-3">
                <CardTitle>投票證明 UUID</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="font-code-zero break-all rounded-md bg-surface-sunken px-3 py-2.5 text-[14px] text-text-primary">
                  {voteToken}
                </div>
                <p className="mt-3 text-[14px] leading-[1.6] text-text-tertiary">
                  請妥善保存此 UUID，這是您投票的唯一證明。系統採用匿名投票機制，無法追溯您的個人身分與投票內容。
                </p>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          {allVoted ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg bg-surface-sunken px-4 py-3 text-[14px] text-text-secondary">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-success-text"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-text-primary">
                    已完成所有開放中的投票活動
                  </p>
                  <p className="mt-0.5 text-text-secondary">
                    感謝您的參與，您可以前往檢視或保存投票證明。
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => router.push("/vote")}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  返回投票列表
                </Button>
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => router.push("/vote/certificate")}
                >
                  查看投票證明
                </Button>
              </div>
            </div>
          ) : nextActivity ? (
            <div className="space-y-4">
              <div className="rounded-lg bg-surface-sunken px-4 py-3">
                <p className="text-[13px] text-text-tertiary">下一個投票活動</p>
                <p className="mt-0.5 text-[15px] font-medium text-text-primary">
                  {nextActivity.name}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => router.push("/vote")}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  返回投票列表
                </Button>
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => router.push(`/vote/${nextActivity._id}`)}
                >
                  繼續投票
                </Button>
              </div>
            </div>
          ) : (
            <Button
              size="lg"
              className="w-full"
              onClick={() => router.push("/vote")}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              返回投票列表
            </Button>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
