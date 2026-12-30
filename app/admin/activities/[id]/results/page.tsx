"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loader";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowLeft, TrendingUp, Users, Award, AlertCircle } from "lucide-react";
import { useAdminAccess } from "@/hooks";
import { formatDateTime } from "@/utils/formatDate";

interface ActivityStats {
  activity: {
    id: string;
    name: string;
    type: string;
    rule: string;
    open_from: string;
    open_to: string;
  };
  statistics: {
    totalVotes: number;
    totalEligibleVoters: number;
    turnoutRate: string;
    optionStats: {
      option_id: string;
      name: string;
      support: number;
      oppose: number;
      neutral: number;
      total: number;
    }[];
  };
}

function ResultsPageContent() {
  const params = useParams();
  const activityId = params.id as string;

  const [stats, setStats] = useState<ActivityStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    try {
      const response = await fetch(`/api/stats?activity_id=${activityId}`, {
        credentials: "include",
      });
      const data = await response.json();

      if (data.success) {
        setStats(data.data);
      } else {
        setError(data.error || "無法載入統計資料");
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
      setError("載入統計資料時發生錯誤");
    } finally {
      setLoading(false);
    }
  };

  useAdminAccess(() => {
    void fetchStats();
  });

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex-1 py-12">
          <Loading text="載入統計資料中..." />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex-1 py-8">
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg bg-surface-sunken px-4 py-4 text-[14px] text-danger-text"
          >
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="text-text-secondary">{error || "無法載入統計資料"}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const totalVotes = stats.statistics.totalVotes || 1;
  const winner =
    stats.activity.rule === "choose_one" &&
    stats.statistics.optionStats.length > 0
      ? stats.statistics.optionStats.reduce((prev, current) =>
          current.support > prev.support ? current : prev,
        )
      : null;

  const sortedOptions = [...stats.statistics.optionStats].sort(
    (a, b) => b.support - a.support,
  );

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

        {/* Activity Info */}
        <Card className="mb-6">
          <CardHeader>
            <h1 className="font-feature-wordmark text-[22px] font-semibold text-text-primary">
              {stats.activity.name}
            </h1>
            <p className="text-[14px] text-text-tertiary">
              {stats.activity.type}
            </p>
          </CardHeader>
          <Separator />
          <CardContent className="pt-4">
            <div className="grid grid-cols-1 gap-3 text-[14px] md:grid-cols-2">
              <div>
                <span className="text-text-tertiary">投票方式：</span>
                <span className="font-medium text-text-primary">
                  {stats.activity.rule === "choose_one" ? "單選" : "多選評分"}
                </span>
              </div>
              <div>
                <span className="text-text-tertiary">活動期間：</span>
                <span className="tabular-nums font-medium text-text-primary">
                  {formatDateTime(stats.activity.open_from)} 至{" "}
                  {formatDateTime(stats.activity.open_to)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="mb-1 text-[13px] font-medium text-text-tertiary">
                  總投票數
                </p>
                <p className="tabular-nums text-[28px] font-semibold leading-tight text-text-primary">
                  {stats.statistics.totalVotes}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-sunken text-primary-text">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="mb-1 text-[13px] font-medium text-text-tertiary">
                  合格選民數
                </p>
                <p className="tabular-nums text-[28px] font-semibold leading-tight text-text-primary">
                  {stats.statistics.totalEligibleVoters}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-sunken text-primary-text">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="mb-1 text-[13px] font-medium text-text-tertiary">
                  投票率
                </p>
                <p className="tabular-nums text-[28px] font-semibold leading-tight text-text-primary">
                  {stats.statistics.turnoutRate}%
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-sunken text-primary-text">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Winner Announcement (for choose_one) */}
        {stats.activity.rule === "choose_one" && winner && (
          <Card className="mb-6 border-primary">
            <CardHeader className="border-b border-border bg-surface-sunken">
              <div className="flex items-center gap-2">
                <Award
                  className="h-5 w-5 text-primary-text"
                  aria-hidden="true"
                />
                <CardTitle>當選者</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[20px] font-semibold text-text-primary">
                    {winner.name}
                  </p>
                  <p className="tabular-nums text-[14px] text-text-tertiary">
                    獲得 {winner.support} 票
                  </p>
                </div>
                <div className="text-right">
                  <p className="tabular-nums text-[28px] font-semibold leading-tight text-primary-text">
                    {((winner.support / totalVotes) * 100).toFixed(1)}%
                  </p>
                  <p className="text-[12px] text-text-tertiary">得票率</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detailed Results */}
        <Card>
          <CardHeader>
            <CardTitle>詳細結果</CardTitle>
          </CardHeader>
          <Separator />
          <CardContent className="pt-5">
            <div className="space-y-6">
              {sortedOptions.map((option, index) => {
                const supportPercent = (option.support / totalVotes) * 100;
                const opposePercent = (option.oppose / totalVotes) * 100;
                const neutralPercent = (option.neutral / totalVotes) * 100;

                return (
                  <div key={option.option_id} className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-sunken text-[13px] font-medium text-text-secondary">
                          {index + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-text-primary">
                            {option.name}
                          </p>
                          {stats.activity.rule === "choose_all" && (
                            <p className="tabular-nums text-[13px] text-text-tertiary">
                              總表態數：{option.total}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="tabular-nums text-[22px] font-semibold leading-tight text-success-text">
                          {option.support}
                        </p>
                        <p className="text-[12px] text-text-tertiary">支持票</p>
                      </div>
                    </div>

                    {/* Progress bars */}
                    {stats.activity.rule === "choose_one" ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[14px]">
                          <span className="text-text-secondary">支持</span>
                          <span className="tabular-nums font-medium text-text-primary">
                            {supportPercent.toFixed(1)}%
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-sunken">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${supportPercent}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <div>
                          <div className="mb-1 flex items-center justify-between text-[14px]">
                            <span className="inline-flex items-center gap-1.5 text-success-text">
                              <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-success"
                              />
                              <span>支持</span>
                            </span>
                            <span className="tabular-nums font-medium text-text-primary">
                              {option.support} ({supportPercent.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken">
                            <div
                              className="h-full rounded-full bg-success transition-all"
                              style={{ width: `${supportPercent}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="mb-1 flex items-center justify-between text-[14px]">
                            <span className="inline-flex items-center gap-1.5 text-danger-text">
                              <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-danger"
                              />
                              <span>反對</span>
                            </span>
                            <span className="tabular-nums font-medium text-text-primary">
                              {option.oppose} ({opposePercent.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken">
                            <div
                              className="h-full rounded-full bg-danger transition-all"
                              style={{ width: `${opposePercent}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="mb-1 flex items-center justify-between text-[14px]">
                            <span className="inline-flex items-center gap-1.5 text-text-secondary">
                              <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-text-muted"
                              />
                              <span>無意見</span>
                            </span>
                            <span className="tabular-nums font-medium text-text-primary">
                              {option.neutral} ({neutralPercent.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken">
                            <div
                              className="h-full rounded-full bg-text-muted transition-all"
                              style={{ width: `${neutralPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {index < sortedOptions.length - 1 && (
                      <Separator className="mt-4" />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

export default function ResultsPage() {
  return <ResultsPageContent />;
}
