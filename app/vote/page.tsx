"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loading } from "@/components/ui/loader";
import {
  Calendar,
  Tag,
  CheckCircle,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import { hasVoted } from "@/lib/votingHistory";
import { useActivities, useUser } from "@/hooks";
import { ActivityStatusBadge } from "@/components/ActivityStatusBadge";

export default function VotePage() {
  const { activities, loading, error } = useActivities();
  const { user } = useUser();

  const currentStudentId = user?.student_id || "";

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex-1 py-12">
          <Loading text="載入中..." />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="page-container flex-1 py-8 md:py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-[24px] font-medium leading-[1.35] text-text-primary md:text-[28px]">
            投票活動選擇
          </h1>
          <p className="mt-1 text-[15px] text-text-tertiary">
            選擇您要參與的投票活動
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex items-center gap-2 rounded-lg bg-surface-sunken px-3 py-2.5 text-[14px] text-danger-text"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="text-text-secondary">{error}</p>
          </div>
        )}

        {/* Activities List */}
        {activities.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-text-tertiary">
                <CheckCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mb-2 text-[18px] font-semibold text-text-primary">
                目前沒有進行中的投票活動
              </h2>
              <p className="mb-6 text-[15px] text-text-tertiary">
                請稍後再回來查看
              </p>
              <Button variant="secondary" asChild>
                <Link href="/">返回首頁</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => {
              const voted = hasVoted(activity._id, currentStudentId);
              return (
                <Card
                  key={activity._id}
                  className="flex flex-col transition-colors hover:bg-surface-hover"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <CardTitle className="text-[17px] leading-[1.4]">
                          {activity.name}
                        </CardTitle>
                        {activity.subtitle && (
                          <p className="mt-1 text-[14px] text-text-tertiary">
                            {activity.subtitle}
                          </p>
                        )}
                      </div>
                      <ActivityStatusBadge activity={activity} />
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between gap-4">
                    <div className="space-y-2.5 text-[14px]">
                      {activity.description && (
                        <p className="line-clamp-2 text-text-secondary">
                          {activity.description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-text-secondary">
                        <Tag
                          className="h-4 w-4 shrink-0 text-text-tertiary"
                          aria-hidden="true"
                        />
                        <span className="text-text-tertiary">類型：</span>
                        <span>{activity.type}</span>
                      </div>

                      <div className="flex items-center gap-2 text-text-secondary">
                        <CheckCircle
                          className="h-4 w-4 shrink-0 text-text-tertiary"
                          aria-hidden="true"
                        />
                        <span className="text-text-tertiary">投票方式：</span>
                        <span>
                          {activity.rule === "choose_all" ? "多選評分" : "單選"}
                        </span>
                      </div>

                      <div className="flex items-start gap-2 text-text-secondary">
                        <Calendar
                          className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="text-text-tertiary">截止時間：</span>
                          <span className="tabular-nums">
                            {new Date(activity.open_to).toLocaleString(
                              "zh-TW",
                              {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      {voted ? (
                        <div className="space-y-2">
                          <Badge
                            variant="success"
                            className="w-full justify-center gap-1.5 py-1.5"
                          >
                            <CheckCircle
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            已完成投票
                          </Badge>
                          <Button className="w-full" variant="secondary" asChild>
                            <Link href={`/vote/${activity._id}`}>查看詳情</Link>
                          </Button>
                        </div>
                      ) : (
                        <Button className="w-full" asChild>
                          <Link href={`/vote/${activity._id}`}>開始投票</Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Back Button */}
        <div className="mt-10">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              返回首頁
            </Link>
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
