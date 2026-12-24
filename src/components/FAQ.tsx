"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { school } from "@/lib/school";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    qEn: "What experience do I need for DevOps?",
    aEn: "The seven-month DevOps program starts with the basics of computers and networks. You can join without prior IT experience.",
    qRu: "Какой опыт нужен для DevOps?",
    aRu: "На семимесячном курсе DevOps мы начинаем с устройства компьютеров и сетей. Можно присоединиться без опыта в IT.",
  },
  {
    qEn: "How are classes held?",
    aEn: "Classes are live on Zoom. You can ask your instructor questions and work with classmates. Contact us for the schedule of the next group.",
    qRu: "Как проходят занятия?",
    aRu: "Занятия проходят в Zoom с преподавателем и группой. Напишите нам, чтобы узнать расписание следующего набора.",
  },
  {
    qEn: "What if I miss a class?",
    aEn: "Every session is recorded and uploaded within 24 hours. You can watch replays at your convenience, and our instructors are available via chat to help you catch up.",
    qRu: "Что если я пропущу занятие?",
    aRu: "Каждое занятие записывается и публикуется в течение 24 часов. Вы можете посмотреть запись в удобное время, а наши преподаватели доступны в чате, чтобы помочь вам наверстать.",
  },
  {
    qEn: "Do you help with job placement?",
    aEn: "We review résumés and LinkedIn profiles and run practice interviews. Ask us which services are included in your program.",
    qRu: "Помогаете ли с трудоустройством?",
    aRu: "Мы помогаем с резюме и профилем LinkedIn, проводим пробные собеседования. Уточните у нас, какие услуги входят в вашу программу.",
  },
  {
    qEn: "What is the payment plan?",
    aEn: "Tell us which program you’re interested in and we’ll share the current tuition and payment options.",
    qRu: "Какой план оплаты?",
    aRu: "Напишите, какая программа вас интересует. Мы расскажем о стоимости и вариантах оплаты для следующего набора.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-[var(--border)] rounded-xl overflow-hidden">
      <button
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[var(--muted-bg)] transition-colors"
      >
        <span className="font-medium text-[var(--foreground)] text-sm">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[var(--muted)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--border)] pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export function FAQ() {
  const { lang, t } = useLanguage();

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-2">
          {t("Frequently Asked Questions", "Часто задаваемые вопросы")}
        </h2>
        <p className="text-[var(--muted)] text-sm">
          {t("Have more questions? Call us at", "Остались вопросы? Позвоните нам")}{" "}
          <a className="underline underline-offset-4" href={school.tel}>{school.phone}</a>
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <FAQItem
            key={i}
            q={lang === "ru" ? faq.qRu : faq.qEn}
            a={lang === "ru" ? faq.aRu : faq.aEn}
          />
        ))}
      </div>
    </section>
  );
}
