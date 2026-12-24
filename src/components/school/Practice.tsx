"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Lightbulb, Plus, SquareTerminal } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { school } from "@/lib/school";
import s from "./School.module.css";

export function OpenLabs({ primary = false }: { primary?: boolean }) {
  const { t } = useLanguage();
  return (
    <a
      className={[s.button, primary ? s.primary : s.outline].join(" ")}
      href={school.labs}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SquareTerminal aria-hidden className={s.icon} />
      {t("Open Labs", "Открыть Labs")}
    </a>
  );
}

export function Labs() {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const steps = [
    {
      name: "Init",
      line: "Initializing provider plugins…",
      result: "Terraform has been successfully initialized!",
      hint: t(
        "Prepare the working directory and the providers this example needs.",
        "Подготовьте рабочую папку и провайдеры для примера.",
      ),
    },
    {
      name: "Plan",
      line: "+ local_file.welcome",
      result: "Plan: 1 to add, 0 to change, 0 to destroy.",
      hint: t(
        "Read the plan. This example will create one local file.",
        "Проверьте план. В примере будет создан один локальный файл.",
      ),
    },
    {
      name: "Apply",
      line: "local_file.welcome: Creation complete",
      result: "Apply complete! Resources: 1 added, 0 changed, 0 destroyed.",
      hint: t(
        "This is a preview of the expected result. No commands run here.",
        "Так выглядит результат после подтверждения плана. В примере команды не выполняются.",
      ),
    },
  ];
  const active = steps[step];
  return (
    <section className={s.labs} id="labs">
      <div className={[s.wrap, s.split].join(" ")}>
        <div className={s.sectionText}>
          <div className={s.eyebrow}>
            <SquareTerminal className={s.icon} aria-hidden />
            {t("Hands-on practice", "Практические задания")}
          </div>
          <h2>JumpToTech Labs</h2>
          <p>
            {t(
              "Pick a track and practice with Linux, Docker, Kubernetes or Terraform. Sign in with your Labs account to continue your work.",
              "Выберите направление и практикуйтесь с Linux, Docker, Kubernetes или Terraform. Чтобы продолжить работу, войдите в Labs.",
            )}
          </p>
          <div className={s.buttons}>
            <OpenLabs primary />
            <Link className={s.material} href="/modules/">
              <BookOpen className={s.icon} aria-hidden />
              {t("Course materials", "Материалы курса")}
            </Link>
          </div>
        </div>
        <div className={s.labDemo}>
          <div className={s.terminalTitle}>
            <span className={s.dots} aria-hidden>
              <i />
              <i />
              <i />
            </span>
            TF-001 · Terraform<span className={s.sample}>{t("Lab preview", "Пример")}</span>
          </div>
          <div className={s.terminalSwitch} role="group" aria-label="Terraform">
            {steps.map((opt, i) => (
              <button key={opt.name} aria-pressed={step === i} onClick={() => setStep(i)}>
                {opt.name}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <pre>
              <b>$</b> terraform {active.name.toLowerCase()}
              {"\n"}
              <span>{active.line}</span>
              {"\n"}
              <em>{active.result}</em>
            </pre>
            <p>{active.hint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Career() {
  const { t } = useLanguage();
  return (
    <section className={s.career} id="career">
      <div className={[s.wrap, s.split].join(" ")}>
        <div className={s.sectionText}>
          <div className={s.eyebrow}>
            <Lightbulb className={s.icon} aria-hidden />
            {t("In development", "В разработке")}
          </div>
          <h2>JumpToTech Career AI</h2>
          <p>
            {t(
              "We’re building a space to compare your skills with job descriptions and practice technical and behavioral interviews. Try a sample question here.",
              "Мы готовим сервис для сравнения навыков с требованиями вакансий и подготовки к техническим и поведенческим интервью. Попробуйте ответить на вопрос.",
            )}
          </p>
        </div>
        <div className={s.question}>
          <strong>{t("Sample interview question", "Пример вопроса на интервью")}</strong>
          <h3>
            {t(
              "A deployment caused a spike in errors. What did you do first, and why?",
              "После релиза резко выросло число ошибок. Что вы сделали в первую очередь и почему?",
            )}
          </h3>
          <details>
            <summary>
              {t("How to structure your answer", "Как построить ответ")}
              <Plus size={18} aria-hidden />
            </summary>
            <p>
              {t(
                "Use a real example from work or a lab. Explain who was affected, what you were responsible for, how you updated the team and how you reduced the impact. Finish with how you verified recovery.",
                "Приведите пример с работы или из лабораторной. Объясните, кого затронул сбой, за что вы отвечали, как информировали команду и снизили ущерб. Расскажите, как убедились, что система восстановилась.",
              )}
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
