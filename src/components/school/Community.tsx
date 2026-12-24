"use client";

import { announcements, discussions } from "@/lib/data";
import { CommunityPhotos } from "@/components/CommunityPhotos";
import { SuccessStories } from "@/components/SuccessStories";
import { FAQ } from "@/components/FAQ";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { DevOpsQuiz } from "@/components/DevOpsQuiz";
import { useLanguage } from "@/contexts/LanguageContext";
import { Bell, MessageSquare, Plus, ThumbsUp } from "lucide-react";
import s from "./School.module.css";

const tagStyles: Record<string, string> = {
  new: "bg-[#1D9E75]/15 text-[#1D9E75] border-[#1D9E75]/25",
  update: "bg-blue-500/15 text-blue-500 border-blue-500/25",
  event: "bg-purple-500/15 text-purple-500 border-purple-500/25",
  deadline: "bg-red-500/15 text-red-500 border-red-500/25",
};

const tagLabels: Record<string, string> = {
  new: "NEW",
  update: "UPDATE",
  event: "EVENT",
  deadline: "DEADLINE",
};

// The archive stores calendar dates without times. Format them in UTC on both server and client.
function Archive() {
  const { t } = useLanguage();
  return (
    <>
      {/* ANNOUNCEMENTS + DISCUSSIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Announcements */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Bell size={20} className="text-[#185FA5]" />
              <h2 className="text-xl font-bold text-[var(--foreground)]">
                {t("Announcements", "Объявления")}
              </h2>
            </div>
            <div className="space-y-4">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] card-hover cursor-default"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-sm font-semibold text-[var(--foreground)] leading-snug">
                      {ann.title}
                    </h3>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide border ${tagStyles[ann.tag]}`}
                    >
                      {tagLabels[ann.tag]}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed mb-2">{ann.body}</p>
                  <p className="text-[10px] text-[var(--muted)]">
                    {new Date(ann.date).toLocaleDateString("en-US", {
                      timeZone: "UTC",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Student Discussions */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare size={20} className="text-[#1D9E75]" />
              <h2 className="text-xl font-bold text-[var(--foreground)]">
                {t("Student Discussions", "Обсуждения студентов")}
              </h2>
            </div>
            <div className="space-y-4">
              {discussions.map((disc) => (
                <div
                  key={disc.id}
                  className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] card-hover cursor-default"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ background: `hsl(${disc.id.charCodeAt(6) * 37 + 180}, 60%, 45%)` }}
                    >
                      {disc.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-semibold text-[var(--foreground)]">
                          {disc.author}
                        </span>
                        <span className="text-[10px] text-[var(--muted)] shrink-0">
                          {new Date(disc.date).toLocaleDateString("en-US", {
                            timeZone: "UTC",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                      <span className="inline-block px-2 py-0.5 rounded-md bg-[#185FA5]/10 text-[#185FA5] text-[10px] font-medium mb-1.5">
                        {disc.module}
                      </span>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{disc.text}</p>
                      <div className="flex items-center gap-1 mt-2 text-xs text-[var(--muted)]">
                        <ThumbsUp size={11} />
                        <span>{disc.likes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Community() {
  const { t } = useLanguage();
  const panels = [
    { id: "quiz", label: t("Try the DevOps quiz", "Пройти тест по DevOps"), content: <DevOpsQuiz /> },
    {
      id: "stories",
      label: t("Student projects and stories", "Проекты и истории студентов"),
      content: (
        <>
          <FeaturedProjects />
          <SuccessStories />
        </>
      ),
    },
    { id: "photos", label: t("Life at JumpToTech", "Жизнь в JumpToTech"), content: <CommunityPhotos /> },
    { id: "archive", label: t("Class archive", "Архив объявлений и обсуждений"), content: <Archive /> },
    { id: "faq", label: t("Frequently asked questions", "Часто задаваемые вопросы"), content: <FAQ /> },
  ];
  return (
    <section className={[s.wrap, s.community].join(" ")}>
      <h2>{t("School life and resources", "Жизнь школы и материалы")}</h2>
      {panels.map(({ id, label, content }) => (
        <details key={id} id={id}>
          <summary>
            {label}
            <Plus size={18} aria-hidden />
          </summary>
          {content}
        </details>
      ))}
    </section>
  );
}
