"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Plus, Trash2, AlertCircle } from "lucide-react";
import { useUser } from "@/hooks";

interface AdminItem {
  student_id: string;
  name?: string;
}

export default function AdminSettingsPage() {
  const router = useRouter();
  const { user, loading: userLoading } = useUser();
  const [loading, setLoading] = useState(true);
  const [rootAdmin, setRootAdmin] = useState<string>("");
  const [admins, setAdmins] = useState<AdminItem[]>([]);
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/admins", { credentials: "include" });
      const data = await response.json();
      if (!data.success) {
        setError(data.error || "載入管理員失敗");
        return;
      }
      setRootAdmin(data.data.root_admin || "");
      setAdmins(data.data.admins || []);
    } catch {
      setError("載入管理員失敗");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userLoading) return;
    if (!user?.isRootAdmin) {
      router.push("/?error=admin_required");
      return;
    }

    let cancelled = false;
    fetch("/api/admins", { credentials: "include" })
      .then((response) => response.json())
      .then((data) => {
        if (cancelled) return;
        if (!data.success) {
          setError(data.error || "載入管理員失敗");
          return;
        }
        setRootAdmin(data.data.root_admin || "");
        setAdmins(data.data.admins || []);
      })
      .catch(() => {
        if (!cancelled) setError("載入管理員失敗");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [router, user, userLoading]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ student_id: studentId, name }),
      });
      const data = await response.json();
      if (!data.success) {
        setError(data.error || "新增管理員失敗");
        return;
      }
      setStudentId("");
      setName("");
      fetchAdmins();
    } catch {
      setError("新增管理員失敗");
    }
  };

  const handleDelete = async (targetStudentId: string) => {
    setError("");
    try {
      const response = await fetch(
        `/api/admins?student_id=${encodeURIComponent(targetStudentId)}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      const data = await response.json();
      if (!data.success) {
        setError(data.error || "刪除管理員失敗");
        return;
      }
      fetchAdmins();
    } catch {
      setError("刪除管理員失敗");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="page-container flex-1 py-8 md:py-10">
        <div className="mx-auto max-w-[800px]">
          <div className="mb-6">
            <Button variant="secondary" asChild>
              <Link href="/admin">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                返回後台
              </Link>
            </Button>
          </div>

          <div className="mb-6">
            <h1 className="font-feature-wordmark text-[22px] font-semibold text-text-primary">
              管理員設定
            </h1>
            <p className="mt-1 text-[14px] text-text-tertiary">
              ROOT_ADMIN 專屬管理介面
            </p>
          </div>

          <Card className="mb-6">
            <CardContent className="space-y-2 py-4">
              <p className="text-[14px] text-text-secondary">
                ROOT_ADMIN：
                <span className="font-code-zero font-medium text-text-primary">
                  {rootAdmin || "未設定"}
                </span>
              </p>
              {error && (
                <p
                  role="alert"
                  className="flex items-center gap-1.5 text-[14px] text-danger-text"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {error}
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>新增管理員</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-5">
              <form
                onSubmit={handleCreate}
                className="grid gap-4 md:grid-cols-3"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="student_id">學號 *</Label>
                  <Input
                    id="student_id"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="font-code-zero"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="name">姓名（選填）</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button type="submit" className="h-11 w-full md:h-9">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    新增
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>管理員列表</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-5">
              {loading ? (
                <p className="text-[14px] text-text-tertiary">載入中...</p>
              ) : admins.length === 0 ? (
                <p className="text-[14px] text-text-tertiary">尚無資料</p>
              ) : (
                <div className="space-y-2">
                  {admins.map((admin) => (
                    <div
                      key={admin.student_id}
                      className="flex items-center justify-between gap-3 rounded-md border border-border px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="font-code-zero font-medium text-text-primary">
                          {admin.student_id}
                        </p>
                        {admin.name && (
                          <p className="text-[14px] text-text-tertiary">
                            {admin.name}
                          </p>
                        )}
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(admin.student_id)}
                        aria-label={`移除管理員 ${admin.student_id}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        移除
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
