"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Lock,
  UserCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  Vote,
  TrendingUp,
} from "lucide-react";
import { useActivities } from "@/hooks";

function ScallopedCircleIcon({ className }: Readonly<{ className?: string }>) {
  // 投票系統代表形狀：扇貝圓（柔軟系），使用 primary 單色填滿
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M32 3c3.5 0 6.2 2.4 9.1 3.6 2.9 1.2 6.5.9 9.1 3.4 2.5 2.5 2.2 6.2 3.4 9.1 1.2 2.9 3.6 5.6 3.6 9.1s-2.4 6.2-3.6 9.1c-1.2 2.9-.9 6.5-3.4 9.1-2.5 2.5-6.2 2.2-9.1 3.4-2.9 1.2-5.6 3.6-9.1 3.6s-6.2-2.4-9.1-3.6c-2.9-1.2-6.5-.9-9.1-3.4-2.5-2.5-2.2-6.2-3.4-9.1C9.2 34.4 6.8 31.7 6.8 28.2s2.4-6.2 3.6-9.1c1.2-2.9.9-6.5 3.4-9.1 2.5-2.5 6.2-2.2 9.1-3.4C25.8 5.4 28.5 3 32 3Z" />
    </svg>
  );
}

export default function HomePage() {
  const { activities, loading } = useActivities();

  const features = [
    {
      icon: Lock,
      title: "安全可靠",
      desc: "採用 OAuth 與 JWT 驗證，沒有人能冒用您的身份投票。",
    },
    {
      icon: UserCheck,
      title: "完全匿名",
      desc: "投票資料轉換為 UUID 匿名記錄，保護選票的隱私權益。",
    },
    {
      icon: Zap,
      title: "快速便捷",
      desc: "無論何時何地都能輕鬆完成投票，並節省大量人力物力。",
    },
  ];

  const steps = [
    {
      num: "1",
      title: "登入系統",
      desc: "使用校務資訊系統 OAuth 登入，我們不會儲存您的額外資料。",
      icon: UserCheck,
    },
    {
      num: "2",
      title: "選擇活動",
      desc: "選擇您要參與的投票活動，檢視候選人介紹與政見。",
      icon: Vote,
    },
    {
      num: "3",
      title: "進行投票",
      desc: "投下您的一票，選票將被轉換為 UUID 匿名紀錄。",
      icon: CheckCircle2,
    },
    {
      num: "4",
      title: "完成投票",
      desc: "取得投票憑證 UUID，確認您的投票已成功記錄。",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="page-container flex-1 py-12 md:py-16">
        {/* Hero Section */}
        <section className="mb-16 max-w-[680px] space-y-6">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-text-tertiary">
            <ScallopedCircleIcon className="h-5 w-5 text-primary" />
            <span>NTHUSA Voting System</span>
          </div>

          <h1 className="text-[32px] font-semibold leading-[1.25] tracking-tight text-text-primary md:text-[44px]">
            國立清華大學學生會
            <br />
            線上投票系統
          </h1>

          <p className="text-[16px] leading-[1.6] text-text-secondary">
            安全、匿名、透明的校園投票平台。使用校務系統登入即可參與開放中的選舉與公投活動，並於投票後透過匿名
            UUID 憑證公開驗票。
          </p>

          <div className="flex flex-col gap-3 pt-2 min-[521px]:flex-row min-[521px]:items-center">
            <Button size="lg" asChild className="w-full min-[521px]:w-auto">
              <Link href="/vote">
                前往投票
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              variant="secondary"
              size="lg"
              asChild
              className="w-full min-[521px]:w-auto"
            >
              <Link href="/verify">公開驗票查詢</Link>
            </Button>
          </div>

          {!loading && activities.length > 0 && (
            <div className="inline-flex items-center gap-2 rounded-lg bg-surface-sunken px-3 py-2 text-[14px] text-text-secondary">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-success"
              />
              <span>
                目前有{" "}
                <strong className="tabular-nums font-semibold text-text-primary">
                  {activities.length}
                </strong>{" "}
                個投票活動進行中
              </span>
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <div className="mb-6">
            <h2 className="text-[24px] font-medium leading-[1.35] text-text-primary md:text-[28px]">
              系統特色
            </h2>
            <p className="mt-1 text-[15px] text-text-tertiary">
              專為學生會設計的透明投票流程
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardHeader className="pb-3">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-surface-sunken text-primary-text">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-[15px] leading-[1.6] text-text-secondary">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* How it works Section */}
        <section>
          <Card>
            <CardHeader className="border-b border-border bg-surface-sunken">
              <CardTitle className="text-[18px] leading-[1.4]">
                投票流程
              </CardTitle>
              <p className="text-[14px] text-text-tertiary">
                四個簡單步驟，完成匿名投票與憑證保存
              </p>
            </CardHeader>
            <CardContent className="p-5 sm:p-6">
              <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.num} className="flex items-start gap-3">
                      <span
                        className={
                          index === 0
                            ? "tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-medium text-on-primary"
                            : "tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-sunken text-[13px] font-medium text-text-secondary"
                        }
                      >
                        {step.num}
                      </span>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-feature-wordmark text-[16px] font-semibold leading-[1.4] text-text-primary">
                            {step.title}
                          </h3>
                          <Icon
                            className="h-4 w-4 shrink-0 text-text-tertiary"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-[14px] leading-[1.6] text-text-secondary">
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
