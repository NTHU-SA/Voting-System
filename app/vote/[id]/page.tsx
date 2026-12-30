"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Loading } from "@/components/ui/loader";
import {
  CheckCircle2,
  Tag,
  Briefcase,
  FileText,
  ArrowLeft,
  AlertCircle,
  Info,
  Brush,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { saveVotingRecord, getVotesByActivityId } from "@/lib/votingHistory";
import { Candidate, IChoiceAll } from "@/types";
import { useActivity, useUser } from "@/hooks";
import { API_CONSTANTS } from "@/lib/constants";
import MarkdownRenderer from "@/components/MarkdownRenderer";

interface ExistingVoteState {
  hasExistingVote: boolean;
  error?: string;
  chooseAllVotes?: Record<string, string>;
  chooseOneVote?: string;
}

async function fetchExistingVoteState(
  activityId: string,
): Promise<ExistingVoteState> {
  const localVotes = getVotesByActivityId(activityId);
  if (localVotes.length === 0) {
    return { hasExistingVote: false };
  }
  if (localVotes.length > 1) {
    return {
      hasExistingVote: true,
      error: API_CONSTANTS.MESSAGES.VOTE_LOCAL_MULTIPLE_TOKENS.join("\n"),
    };
  }

  const response = await fetch(`/api/votes/${localVotes[0].token}`, {
    credentials: "include",
  });
  if (!response.ok) {
    return { hasExistingVote: false };
  }

  const data = await response.json();
  if (!data.success || !data.data) {
    return { hasExistingVote: false };
  }

  const voteData = data.data;
  const result: ExistingVoteState = {
    hasExistingVote: true,
    error: API_CONSTANTS.MESSAGES.VOTE_ALREADY_SUBMITTED,
  };

  if (voteData.rule === "choose_all" && voteData.choose_all) {
    const votes: Record<string, string> = {};
    voteData.choose_all.forEach((choice: IChoiceAll) => {
      votes[choice.option_id.toString()] = choice.remark;
    });
    result.chooseAllVotes = votes;
  } else if (voteData.rule === "choose_one" && voteData.choose_one) {
    result.chooseOneVote = voteData.choose_one;
  }

  return result;
}

export default function VotingPage() {
  const params = useParams();
  const router = useRouter();
  const activityId = params.id as string;

  const {
    activity,
    loading,
    error: activityError,
  } = useActivity(activityId, true);
  const { user } = useUser();

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [hasExistingVote, setHasExistingVote] = useState(false);
  const [loadingVote, setLoadingVote] = useState(true);

  // Vote state
  const [chooseAllVotes, setChooseAllVotes] = useState<Record<string, string>>(
    {},
  );
  const [chooseOneVote, setChooseOneVote] = useState<string>("");

  // Load existing vote from localStorage
  useEffect(() => {
    let cancelled = false;

    const loadExistingVote = async () => {
      if (!activity || !activityId) {
        if (!cancelled) setLoadingVote(false);
        return;
      }

      try {
        const state = await fetchExistingVoteState(activityId);
        if (cancelled) return;
        if (state.chooseAllVotes) setChooseAllVotes(state.chooseAllVotes);
        if (state.chooseOneVote) setChooseOneVote(state.chooseOneVote);
        if (state.hasExistingVote) setHasExistingVote(true);
        if (state.error) setError(state.error);
      } catch (err) {
        console.error("Error loading existing vote:", err);
      } finally {
        if (!cancelled) setLoadingVote(false);
      }
    };

    void loadExistingVote();

    return () => {
      cancelled = true;
    };
  }, [activity, activityId]);

  const getChooseAllValue = (optionId: string) => {
    if (chooseAllVotes[optionId]) return chooseAllVotes[optionId];
    return !hasExistingVote && !loadingVote ? "我沒有意見" : "";
  };

  const handleChooseAllChange = (optionId: string, remark: string) => {
    setChooseAllVotes((prev) => ({
      ...prev,
      [optionId]: remark,
    }));
  };

  const handleSubmitVote = async () => {
    if (!activity) return;

    if (activity.rule === "choose_one" && !chooseOneVote) {
      setError("請選擇一個選項");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const voteData = {
        activity_id: activityId,
        rule: activity.rule,
        ...(activity.rule === "choose_all"
          ? {
              choose_all: activity.options.map((option) => ({
                option_id: option._id,
                remark: chooseAllVotes[option._id] || "我沒有意見",
              })),
            }
          : {
              choose_one: chooseOneVote,
            }),
      };

      const response = await fetch("/api/votes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(voteData),
      });

      const data = await response.json();

      if (data.success) {
        saveVotingRecord(
          activityId,
          data.data.token,
          activity.name,
          user?.student_id || "",
        );

        router.push(
          `/vote/${activityId}/completion?token=${data.data.token}&name=${encodeURIComponent(activity.name)}`,
        );
      } else if (data.error === "User has already voted") {
        setError(
          API_CONSTANTS.MESSAGES.VOTE_ALREADY_VOTED_NO_TOKEN.join("\n"),
        );
      } else {
        setError(data.error || "投票失敗");
      }
    } catch (err) {
      console.error("Error submitting vote:", err);
      setError("投票時發生錯誤");
    } finally {
      setSubmitting(false);
    }
  };

  const renderCandidate = (candidate: Candidate, role?: string) => {
    return (
      <div className="mb-4 rounded-lg border border-border bg-surface p-4 last:mb-0">
        <div className="mb-3 flex items-start gap-4">
          {candidate.avatar_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={candidate.avatar_url}
              alt={candidate.name}
              className="h-20 w-20 shrink-0 rounded-full border border-border object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            {role && (
              <Badge variant="default" className="mb-1.5">
                {role}
              </Badge>
            )}
            <h4 className="mb-1 text-[18px] font-semibold text-text-primary">
              {candidate.name}
            </h4>
            {(candidate.department || candidate.college) && (
              <>
                {candidate.department && (
                  <p className="text-[14px] font-medium text-primary-text">
                    {candidate.department}
                  </p>
                )}
                {candidate.college && (
                  <p className="text-[14px] text-text-tertiary">
                    {candidate.college}
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {candidate.description && candidate.description.length > 0 && (
          <div className="mb-3 rounded-md bg-surface-sunken p-3">
            <div className="mb-1.5 flex items-center gap-2">
              <Brush
                className="h-4 w-4 text-text-tertiary"
                aria-hidden="true"
              />
              <p className="text-[14px] font-semibold text-text-primary">
                介紹
              </p>
            </div>
            <MarkdownRenderer
              content={candidate.description}
              className="space-y-2 break-words text-[14px] text-text-secondary"
            />
          </div>
        )}

        {candidate.personal_experiences &&
          candidate.personal_experiences.length > 0 && (
            <div className="mb-3 rounded-md bg-surface-sunken p-3">
              <div className="mb-1.5 flex items-center gap-2">
                <Briefcase
                  className="h-4 w-4 text-text-tertiary"
                  aria-hidden="true"
                />
                <p className="text-[14px] font-semibold text-text-primary">
                  經歷
                </p>
              </div>
              <ul className="list-inside list-disc space-y-1 text-[14px] text-text-secondary">
                {candidate.personal_experiences.map((exp: string) => (
                  <li key={`${candidate.name}-exp-${exp}`}>
                    <MarkdownRenderer content={exp} className="break-words" />
                  </li>
                ))}
              </ul>
            </div>
          )}

        {candidate.political_opinions &&
          candidate.political_opinions.length > 0 && (
            <div className="rounded-md bg-surface-sunken p-3">
              <div className="mb-1.5 flex items-center gap-2">
                <FileText
                  className="h-4 w-4 text-text-tertiary"
                  aria-hidden="true"
                />
                <p className="text-[14px] font-semibold text-text-primary">
                  政見
                </p>
              </div>
              <ul className="list-inside list-disc space-y-1 text-[14px] text-text-secondary">
                {candidate.political_opinions.map((opinion: string) => (
                  <li key={`${candidate.name}-op-${opinion}`}>
                    <MarkdownRenderer
                      content={opinion}
                      className="break-words"
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex flex-1 items-center justify-center py-12">
          <Loading text="載入中..." />
        </main>
        <Footer />
      </div>
    );
  }

  if (!activity || activityError) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="page-container flex flex-1 items-center justify-center py-12">
          <Card className="w-full max-w-md">
            <CardContent className="py-12 text-center">
              <h1 className="font-feature-wordmark mb-4 text-[22px] font-semibold text-text-primary">
                找不到投票活動
              </h1>
              <Button onClick={() => router.push("/vote")}>返回投票列表</Button>
            </CardContent>
          </Card>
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
          {/* Activity Header Card */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex flex-col gap-2">
                <h1 className="text-[24px] font-medium leading-[1.35] text-text-primary md:text-[28px]">
                  {activity.name}
                </h1>
                {activity.description && (
                  <p className="mt-1 whitespace-pre-wrap text-[15px] leading-[1.6] text-text-secondary">
                    {activity.description}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap gap-4 text-[14px] text-text-tertiary">
                  <div className="flex items-center gap-1.5">
                    <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>類型：{activity.type}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      投票方式：
                      {activity.rule === "choose_all" ? "多選評分" : "單選"}
                    </span>
                  </div>
                </div>
              </div>
            </CardHeader>
            {activity.rule === "choose_all" && (
              <>
                <Separator />
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2 rounded-md bg-surface-sunken px-3 py-2 text-[14px] text-text-secondary">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-info-text"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-text-primary">
                        投票說明：
                      </strong>
                      <span>
                        請對每位候選人表達您的意見（支持、反對或無意見）。
                      </span>
                    </span>
                  </div>
                </CardContent>
              </>
            )}
          </Card>

          {/* Floating Toast Feedback */}
          {error && (
            <div
              role="alert"
              className="fixed top-[calc(3.5rem+1rem)] left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
            >
              <div className="flex items-start gap-3 rounded-lg border border-border bg-surface px-3.5 py-3 text-[14px] text-text-primary shadow-[0_4px_12px_rgb(0_0_0_/_10%)] dark:shadow-[0_4px_16px_rgb(0_0_0_/_40%)]">
                {hasExistingVote ? (
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-info-text"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-danger-text"
                    aria-hidden="true"
                  />
                )}
                <p className="flex-1 whitespace-pre-line font-medium text-text-primary">
                  {error}
                </p>
                {!hasExistingVote && (
                  <button
                    onClick={() => setError("")}
                    className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-tertiary hover:bg-surface-hover hover:text-text-primary"
                    type="button"
                    aria-label="關閉提示"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Options/Candidates */}
          <div className="mb-8 space-y-4">
            {activity.options.map((option, index) => {
              const currentValue = getChooseAllValue(option._id);
              const isSelectedOne = chooseOneVote === option._id;
              return (
                <Card key={option._id}>
                  <CardHeader>
                    <CardTitle className="text-[18px]">
                      {option.label || `候選人 ${index + 1}`}
                    </CardTitle>
                  </CardHeader>
                  <Separator />
                  <CardContent className="pt-5">
                    {option.candidate && renderCandidate(option.candidate)}
                    {option.vice?.map((vice) => (
                      <div
                        key={`${option._id}-vice-${vice.name}-${vice.department || ""}`}
                        className="mt-3"
                      >
                        {renderCandidate(vice)}
                      </div>
                    ))}

                    {/* Vote Selection */}
                    <fieldset className="mt-5 border-t border-border pt-5">
                      <legend className="mb-3 text-[14px] font-medium text-text-primary">
                        您的選擇
                      </legend>
                      {activity.rule === "choose_all" ? (
                        <div className="grid grid-cols-1 gap-2 min-[521px]:grid-cols-3">
                          <Button
                            type="button"
                            onClick={() =>
                              handleChooseAllChange(option._id, "我要投給他")
                            }
                            disabled={hasExistingVote}
                            variant={
                              currentValue === "我要投給他"
                                ? "default"
                                : "secondary"
                            }
                            aria-pressed={currentValue === "我要投給他"}
                            className={cn(
                              "h-11 min-[521px]:h-9",
                              currentValue === "我要投給他" &&
                                "bg-success-text text-on-primary hover:bg-success-text/90 active:bg-success-text/80",
                            )}
                          >
                            我要投給他
                          </Button>
                          <Button
                            type="button"
                            onClick={() =>
                              handleChooseAllChange(option._id, "我不投給他")
                            }
                            disabled={hasExistingVote}
                            variant={
                              currentValue === "我不投給他"
                                ? "destructive"
                                : "secondary"
                            }
                            aria-pressed={currentValue === "我不投給他"}
                            className="h-11 min-[521px]:h-9"
                          >
                            我不投給他
                          </Button>
                          <Button
                            type="button"
                            onClick={() =>
                              handleChooseAllChange(option._id, "我沒有意見")
                            }
                            disabled={hasExistingVote}
                            variant="secondary"
                            aria-pressed={currentValue === "我沒有意見"}
                            className={cn(
                              "h-11 min-[521px]:h-9",
                              currentValue === "我沒有意見" &&
                                "border-primary-text bg-surface-active text-text-primary hover:bg-surface-active",
                            )}
                          >
                            我沒有意見
                          </Button>
                        </div>
                      ) : (
                        <Button
                          type="button"
                          onClick={() => setChooseOneVote(option._id)}
                          disabled={hasExistingVote}
                          variant={isSelectedOne ? "default" : "secondary"}
                          aria-pressed={isSelectedOne}
                          className="w-full"
                          size="lg"
                        >
                          {isSelectedOne ? "✓ 已選擇" : "選擇此候選人"}
                        </Button>
                      )}
                    </fieldset>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Submit Action Bar */}
          <div className="flex flex-col gap-3 min-[521px]:flex-row">
            <Button
              onClick={() => router.push("/vote")}
              variant="secondary"
              size="lg"
              className="flex-1"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              返回
            </Button>
            {!hasExistingVote && (
              <Button
                onClick={handleSubmitVote}
                size="lg"
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? "提交中..." : "確認投票"}
              </Button>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
