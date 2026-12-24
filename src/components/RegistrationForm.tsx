"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail } from "lucide-react";
import { school } from "@/lib/school";

export function RegistrationForm({
  program,
  onProgramChange,
}: {
  program: string;
  onProgramChange: (name: string) => void;
}) {
  const { t } = useLanguage();
  const [draftOpened, setDraftOpened] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    referral: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`JumpToTech enrollment — ${program || "Program guidance"}`);
    const body = encodeURIComponent(
      `Program: ${program || "Undecided"}\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nExperience: ${form.experience}\nHeard about us: ${form.referral}\nMessage: ${form.message}`,
    );
    window.location.href = `mailto:${school.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <section id="register" className="bg-[var(--card-bg)] border-y border-[var(--border)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-2">
            {t("Ask about enrollment", "Заявка на обучение")}
          </h2>
          <p className="text-[var(--muted)]">
            {t(
              "Choose a program. You can review and send your request in your email app.",
              "Выберите программу. Проверьте и отправьте заявку в почтовом приложении.",
            )}
          </p>
        </div>

        <form method="post" onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="interest-program" className="block text-sm font-medium mb-1.5">
              {t("Program", "Программа")}
            </label>
            <select
              id="interest-program"
              name="program"
              value={program}
              onChange={(e) => onProgramChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
            >
              <option value="">{t("Help me choose", "Помогите мне выбрать")}</option>
              <option>DevOps &amp; Cloud</option>
              <option>Cybersecurity</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="interest-name"
                className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
              >
                {t("Full Name", "Полное имя")} *
              </label>
              <input
                type="text"
                id="interest-name"
                autoComplete="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder={t("Your full name", "Ваше полное имя")}
                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[#185FA5]/30 focus:border-[#185FA5] transition-colors text-base"
              />
            </div>
            <div>
              <label
                htmlFor="interest-email"
                className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
              >
                {t("Email", "Email")} *
              </label>
              <input
                type="email"
                id="interest-email"
                autoComplete="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[#185FA5]/30 focus:border-[#185FA5] transition-colors text-base"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="interest-phone"
                className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
              >
                {t("Phone Number", "Номер телефона")} *
              </label>
              <input
                type="tel"
                id="interest-phone"
                autoComplete="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[#185FA5]/30 focus:border-[#185FA5] transition-colors text-base"
              />
            </div>
            <div>
              <label
                htmlFor="interest-experience"
                className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
              >
                {t("Experience Level", "Уровень опыта")} *
              </label>
              <select
                id="interest-experience"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[#185FA5]/30 focus:border-[#185FA5] transition-colors text-base cursor-pointer"
              >
                <option value="" disabled>
                  {t("Select your level", "Выберите уровень")}
                </option>
                <option value="Beginner">{t("Beginner", "Начинающий")}</option>
                <option value="Some IT experience">
                  {t("Some IT experience", "Есть базовые IT знания")}
                </option>
                <option value="Career changer">{t("Career changer", "Смена профессии")}</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="interest-referral"
              className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
            >
              {t("How did you hear about us?", "Как вы узнали о нас?")}
            </label>
            <input
              type="text"
              id="interest-referral"
              name="referral"
              value={form.referral}
              onChange={handleChange}
              placeholder={t("Google, Instagram, friend referral...", "Google, Instagram, знакомые...")}
              className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[#185FA5]/30 focus:border-[#185FA5] transition-colors text-base"
            />
          </div>

          <div>
            <label
              htmlFor="interest-message"
              className="block text-sm font-medium text-[var(--foreground)] mb-1.5"
            >
              {t("Message (optional)", "Сообщение (необязательно)")}
            </label>
            <textarea
              id="interest-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={3}
              placeholder={t(
                "Any questions or additional info...",
                "Вопросы или дополнительная информация...",
              )}
              className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[#185FA5]/30 focus:border-[#185FA5] transition-colors text-base resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-500 transition-colors text-base"
          >
            <Mail aria-hidden size={18} />
            {t("Open email draft", "Открыть письмо")}
          </button>

          <p className="text-xs text-center text-[var(--muted)]">
            {t(
              "By sending this email you agree to be contacted by JumpToTech.",
              "Отправляя письмо, вы соглашаетесь, что JumpToTech свяжется с вами.",
            )}
          </p>
          {draftOpened && (
            <p role="status" className="text-center text-sm text-[var(--foreground)]">
              {t(
                "Press Send in your email app. If it didn’t open, email",
                "Нажмите «Отправить» в почтовом приложении. Если оно не открылось, напишите на",
              )}{" "}
              <a href={`mailto:${school.email}`} className="underline break-all">
                {school.email}
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
