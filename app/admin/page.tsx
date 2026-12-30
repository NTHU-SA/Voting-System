"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Loading } from "@/components/ui/loader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  RefreshCw,
  ClipboardList,
  CheckCircle,
  Clock,
  Edit,
  BarChart3,
  ClipboardCheck,
  AlertCircle,
  Shield,
} from "lucide-react";
import { useAdminAccess, useAdminActivities, useUser } from "@/hooks";
import { ActivityStatusBadge } from "@/components/ActivityStatusBadge";
import { getActivityStatus } from "@/lib/activities";

function AdminDashboardContent() {
  const { activities, loading, error, refetch } = useAdminActivities();
  const { user } = useUser();

  useAdminAccess();

  const activeCount = activities.filter(
    (a) => getActivityStatus(a) === "active",
  ).length;

  const completedCount = activities.filter(
    (a) => getActivityStatus(a) === "ended",
  ).length;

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
        {/* Title */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[24px] font-medium leading-[1.35] text-text-primary md:text-[28px]">
              管理員後台
            </h1>
            <p className="mt-1 text-[15px] text-text-tertiary">
              投票系統管理控制台
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/admin/activities/new">
                <Plus className="h-4 w-4" aria-hidden="true" />
                新增投票活動
              </Link>
            </Button>
            <Button variant="secondary" onClick={() => refetch()}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              重新整理
            </Button>
            {user?.isRootAdmin && (
              <Button variant="secondary" asChild>
                <Link href="/admin/settings">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  管理員設定
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="mb-1 text-[13px] font-medium text-text-tertiary">
                  總活動數
                </p>
                <p className="tabular-nums text-[28px] font-semibold leading-tight text-text-primary">
                  {activities.length}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-sunken text-primary-text">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="mb-1 text-[13px] font-medium text-text-tertiary">
                  進行中
                </p>
                <p className="tabular-nums text-[28px] font-semibold leading-tight text-success-text">
                  {activeCount}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-sunken text-success-text">
                <CheckCircle className="h-5 w-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="mb-1 text-[13px] font-medium text-text-tertiary">
                  已結束
                </p>
                <p className="tabular-nums text-[28px] font-semibold leading-tight text-text-secondary">
                  {completedCount}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-sunken text-text-tertiary">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex items-center gap-2 rounded-lg bg-surface-sunken px-4 py-3 text-[14px] text-danger-text"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="text-text-secondary">{error}</p>
          </div>
        )}

        {/* Activities Table */}
        <Card>
          <CardHeader>
            <CardTitle>投票活動列表</CardTitle>
          </CardHeader>
          <Separator />
          <CardContent className="p-0 sm:p-0">
            {activities.length === 0 ? (
              <div className="px-4 py-16 text-center">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-text-tertiary">
                  <ClipboardList className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mb-6 text-[15px] text-text-tertiary">
                  目前沒有任何投票活動
                </p>
                <Button asChild>
                  <Link href="/admin/activities/new">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    新增第一個活動
                  </Link>
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>活動名稱</TableHead>
                    <TableHead>狀態</TableHead>
                    <TableHead>投票方式</TableHead>
                    <TableHead className="text-right">候選人數</TableHead>
                    <TableHead className="text-right">已投票</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activities.map((activity) => (
                    <TableRow key={String(activity._id)}>
                      <TableCell>
                        <div className="font-medium text-text-primary">
                          {activity.name}
                        </div>
                        <div className="text-[12px] text-text-tertiary">
                          {activity.type}
                        </div>
                      </TableCell>
                      <TableCell>
                        <ActivityStatusBadge activity={activity} />
                      </TableCell>
                      <TableCell className="text-text-secondary">
                        {activity.rule === "choose_all" ? "多選評分" : "單選"}
                      </TableCell>
                      <TableCell className="tabular-nums text-right text-text-primary">
                        {activity.options?.length || 0}
                      </TableCell>
                      <TableCell className="tabular-nums text-right text-text-primary">
                        {activity.users?.length || 0}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1.5">
                          <Button size="sm" variant="secondary" asChild>
                            <Link href={`/admin/activities/${activity._id}`}>
                              <Edit className="h-3.5 w-3.5" aria-hidden="true" />
                              管理
                            </Link>
                          </Button>
                          <Button size="sm" variant="secondary" asChild>
                            <Link
                              href={`/admin/activities/${activity._id}/results`}
                            >
                              <BarChart3
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              統計
                            </Link>
                          </Button>
                          <Button size="sm" variant="secondary" asChild>
                            <Link
                              href={`/admin/activities/${activity._id}/verification`}
                            >
                              <ClipboardCheck
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              驗票
                            </Link>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

export default function AdminDashboard() {
  return <AdminDashboardContent />;
}
