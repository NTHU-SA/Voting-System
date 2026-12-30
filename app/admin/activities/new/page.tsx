"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Check,
} from "lucide-react";
import { useOptionForm } from "../_components/useOptionForm";
import { OptionFormSection } from "../_components/OptionFormSection";
import { ActivityFormFields } from "../_components/ActivityFormFields";
import { buildOptionPayload } from "../_components/utils";
import { fromDateTimeLocalString } from "@/utils/formatDate";

function NewActivityWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 1: Activity info
  const [activityData, setActivityData] = useState({
    name: "",
    type: "",
    description: "",
    rule: "choose_one" as "choose_one" | "choose_all",
    open_from: "",
    open_to: "",
  });

  // Step 2: Options/Candidates - using custom hook
  const optionFormHook = useOptionForm();
  const { options } = optionFormHook;

  // Check admin access on mount
  useEffect(() => {
    const checkAdminAccess = async () => {
      try {
        const response = await fetch("/api/auth/check");
        const data = await response.json();

        if (!data.authenticated || !data.user?.isAdmin) {
          router.push("/?error=admin_required");
          return;
        }
      } catch (err) {
        console.error("Error checking admin access:", err);
        router.push("/?error=auth_failed");
      }
    };
    void checkAdminAccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleActivityChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setActivityData((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep1 = () => {
    if (
      !activityData.name ||
      !activityData.type ||
      !activityData.open_from ||
      !activityData.open_to
    ) {
      setError("請填寫所有必填欄位");
      return false;
    }

    const openFrom = new Date(activityData.open_from);
    const openTo = new Date(activityData.open_to);
    if (openFrom >= openTo) {
      setError("結束時間必須晚於開始時間");
      return false;
    }

    return true;
  };

  const handleNextStep = () => {
    setError("");
    if (currentStep === 1) {
      if (validateStep1()) {
        setCurrentStep(2);
      }
    }
  };

  const handleSubmit = async () => {
    if (options.length === 0) {
      setError("請至少新增一個候選人");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Create activity - convert datetime-local strings to UTC ISO strings
      const activityPayload = {
        ...activityData,
        open_from: fromDateTimeLocalString(activityData.open_from).toISOString(),
        open_to: fromDateTimeLocalString(activityData.open_to).toISOString(),
      };
      
      const activityResponse = await fetch("/api/activities", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(activityPayload),
      });

      const activityResult = await activityResponse.json();

      if (!activityResult.success) {
        setError(activityResult.error || "建立活動失敗");
        setLoading(false);
        return;
      }

      const activityId = activityResult.data._id;

      // Create options
      for (const option of options) {
        const optionData = buildOptionPayload(option);
        optionData.activity_id = activityId;

        await fetch("/api/options", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(optionData),
        });
      }

      router.push(`/admin/activities/${activityId}`);
    } catch (err) {
      console.error("Error creating activity:", err);
      setError("建立活動時發生錯誤");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="page-container flex-1 py-8 md:py-10">
        <div className="mx-auto max-w-[900px]">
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
              新增投票活動
            </h1>
            <p className="mt-1 text-[14px] text-text-tertiary">
              依照步驟建立活動資訊與候選人資料
            </p>
          </div>

          {/* Progress Indicator */}
          <ol className="mb-6 flex items-center justify-between gap-4">
            <li
              className="flex items-center gap-3"
              aria-current={currentStep === 1 ? "step" : undefined}
            >
              <span
                className={`tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-medium ${
                  currentStep >= 1
                    ? "bg-primary text-on-primary"
                    : "bg-surface-sunken text-text-secondary"
                }`}
              >
                {currentStep > 1 ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  "1"
                )}
              </span>
              <div>
                <p className="text-[14px] font-medium text-text-primary">
                  步驟 1
                </p>
                <p className="text-[12px] text-text-tertiary">活動基本資訊</p>
              </div>
            </li>

            <li aria-hidden="true" className="h-px flex-1 bg-border" />

            <li
              className="flex items-center gap-3"
              aria-current={currentStep === 2 ? "step" : undefined}
            >
              <span
                className={`tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-medium ${
                  currentStep >= 2
                    ? "bg-primary text-on-primary"
                    : "bg-surface-sunken text-text-secondary"
                }`}
              >
                2
              </span>
              <div>
                <p className="text-[14px] font-medium text-text-primary">
                  步驟 2
                </p>
                <p className="text-[12px] text-text-tertiary">新增候選人</p>
              </div>
            </li>
          </ol>

          <Card>
            <CardHeader>
              <CardTitle>
                {currentStep === 1 ? "活動基本資訊" : "新增候選人"}
              </CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-5">
              {error && (
                <div
                  role="alert"
                  className="mb-5 flex items-center gap-2 rounded-lg bg-surface-sunken px-3.5 py-2.5 text-[14px] text-danger-text"
                >
                  <AlertCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-text-secondary">{error}</p>
                </div>
              )}

              {currentStep === 1 && (
                <div>
                  <ActivityFormFields
                    formData={activityData}
                    onChange={handleActivityChange}
                  />

                  <div className="flex gap-3 pt-6">
                    <Button
                      type="button"
                      onClick={handleNextStep}
                      className="flex-1"
                    >
                      下一步：新增候選人
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <OptionFormSection
                    options={optionFormHook.options}
                    currentOption={optionFormHook.currentOption}
                    setCurrentOption={optionFormHook.setCurrentOption}
                    editingIndex={optionFormHook.editingIndex}
                    updateCandidate={optionFormHook.updateCandidate}
                    addVice={optionFormHook.addVice}
                    removeVice={optionFormHook.removeVice}
                    updateVice={optionFormHook.updateVice}
                    addOrUpdateOption={optionFormHook.addOrUpdateOption}
                    editOption={optionFormHook.editOption}
                    removeOption={optionFormHook.removeOption}
                    resetForm={optionFormHook.resetForm}
                  />

                  <Separator />

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setCurrentStep(1)}
                      className="flex-1"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      上一步
                    </Button>
                    <Button
                      type="button"
                      onClick={handleSubmit}
                      disabled={loading || options.length === 0}
                      className="flex-1"
                    >
                      {loading ? (
                        <>
                          <Loader
                            size="sm"
                            className="border-on-primary border-r-transparent"
                          />
                          <span>建立中...</span>
                        </>
                      ) : (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          完成建立
                        </>
                      )}
                    </Button>
                  </div>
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

export default function NewActivityWizardPage() {
  return <NewActivityWizard />;
}
