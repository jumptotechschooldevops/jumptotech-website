"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronRight, Columns2, Cloud, Instagram, Mail, Phone, ShieldCheck, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { school } from "@/lib/school";
import s from "./School.module.css";

type Track = "dev" | "cyber";

export function Contacts() {
  const { t } = useLanguage();
  return (
    <>
      <div className={s.buttons}>
        <a href={school.tel} className={[s.button, s.primary].join(" ")}>
          <Phone className={s.icon} aria-hidden />
          {school.phone}
        </a>
        <a
          href={school.instagram}
          className={[s.button, s.outline].join(" ")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram className={s.icon} aria-hidden />
          {t("Message on Instagram", "Написать в Instagram")}
        </a>
      </div>
      <a className={s.contactEmail} href={`mailto:${school.email}`}>
        <Mail className={s.icon} aria-hidden />
        <span>{school.email}</span>
      </a>
    </>
  );
}

export function Programs({ onChoose }: { onChoose: (program: string) => void }) {
  const { t } = useLanguage();
  const [view, setView] = useState<Track | "compare">("compare");
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const tracks = {
    dev: {
      title: "DevOps & Cloud",
      icon: Cloud,
      description: t(
        "Go from a Git commit to a running application on AWS with Docker, Terraform and Kubernetes.",
        "Соберите Docker-образ, подготовьте инфраструктуру в Terraform и запустите приложение в Kubernetes на AWS.",
      ),
      lessons: [
        [
          t("Linux and networking", "Linux и сети"),
          t(
            "Start with the command line, Git and the path a request takes to an application.",
            "Разберите командную строку, Git и путь запроса к приложению.",
          ),
        ],
        [
          t("AWS and Terraform", "AWS и Terraform"),
          t(
            "Design a network and describe your infrastructure in code.",
            "Спроектируйте сеть и опишите инфраструктуру в коде.",
          ),
        ],
        [
          t("Docker, Kubernetes and CI/CD", "Docker, Kubernetes и CI/CD"),
          t(
            "Package an app, automate its release and check the deployment.",
            "Упакуйте приложение, автоматизируйте релиз и проверьте развёртывание.",
          ),
        ],
      ],
      project: t(
        "Follow a restaurant ordering app from source code to a running service on AWS.",
        "Проследите путь приложения для заказа еды от исходного кода до сервиса в AWS.",
      ),
    },
    cyber: {
      title: "Cybersecurity",
      icon: ShieldCheck,
      description: t(
        "Learn how Red Team and Purple Team work together to spot risks, investigate alerts and improve defenses.",
        "Изучите, как Red Team и Purple Team выявляют риски, расследуют инциденты и улучшают защиту.",
      ),
      lessons: [
        [
          "Red Team",
          t(
            "Learn how a team plans an authorized security assessment and presents its findings.",
            "Узнайте, как команда планирует согласованную проверку безопасности и представляет результаты.",
          ),
        ],
        [
          "Purple Team",
          t(
            "Connect security events to alerts and see how teams improve detection together.",
            "Свяжите события с оповещениями и разберите, как команды вместе улучшают обнаружение угроз.",
          ),
        ],
        [
          t("Incident response", "Реагирование на инциденты"),
          t(
            "Read logs, build a timeline and communicate the impact of an incident.",
            "Изучите журналы событий, восстановите хронологию и объясните последствия инцидента.",
          ),
        ],
      ],
      project: t(
        "Review a sample sign-in alert, separate evidence from assumptions and write a short incident report.",
        "Разберите учебное оповещение о входе в систему, отделите факты от предположений и составьте краткий отчёт.",
      ),
    },
  };
  const keys: Track[] = ["dev", "cyber"];
  const rows = [
    [
      t("If you enjoy", "Что вам интереснее"),
      t(
        "Building systems and making releases reliable.",
        "Строить системы и повышать надёжность релизов.",
      ),
      t(
        "Investigating incidents and making systems safer.",
        "Разбирать инциденты и улучшать защиту систем.",
      ),
    ],
    [
      t("What you practice", "Практика"),
      t(
        "AWS networking, Terraform, Docker, CI/CD and Kubernetes.",
        "Сети AWS, Terraform, Docker, CI/CD и Kubernetes.",
      ),
      t(
        "Alert analysis and incident response with Red Team and Purple Team exercises.",
        "Анализ оповещений и реагирование на инциденты в упражнениях Red Team и Purple Team.",
      ),
    ],
    [
      t("Example of your work", "Пример работы"),
      t(
        "An application deployment you can repeat and verify.",
        "Повторяемое развёртывание приложения с проверкой результата.",
      ),
      t(
        "An incident timeline with evidence and next steps.",
        "Хронология инцидента с фактами и планом действий.",
      ),
    ],
  ];
  const course = view === "compare" ? null : tracks[view];
  function show(next: typeof view) {
    setView(next);
    const el = dialog.current;
    if (!el) return;
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    close.current?.focus({ preventScroll: true });
  }
  return (
    <section id="programs" className={s.programs}>
      <div className={s.wrap}>
        <div className={s.sectionHead}>
          <h2>{t("Choose your program", "Выберите программу")}</h2>
          <button className={s.compare} aria-haspopup="dialog" onClick={() => show("compare")}>
            <Columns2 className={s.icon} aria-hidden />
            {t("Compare programs", "Сравнить программы")}
          </button>
        </div>
        <div className={s.pairs}>
          {keys.map((id) => {
            const { title, icon: Icon, description } = tracks[id];
            return (
              <article key={id} className={[s.program, s[id]].join(" ")}>
                <div className={s.design}>
                  <Image alt="" width={256} height={240} src={`/school/${id}.svg`} />
                </div>
                <span className={s.sigil}>
                  <Icon className={s.icon} aria-hidden />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <button className={s.programMore} aria-haspopup="dialog" onClick={() => show(id)}>
                  {t("View curriculum", "Подробнее о курсе")} <span className="sr-only">{title}</span>
                  <ChevronRight className={s.icon} aria-hidden />
                </button>
              </article>
            );
          })}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="program-title"
        className={[s.modal, view === "compare" ? s.comparison : s[view]].join(" ")}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={s.modalBody}>
          <button
            ref={close}
            className={s.exit}
            onClick={() => dialog.current?.close()}
            aria-label={t("Close", "Закрыть")}
          >
            <X size={20} />
          </button>
          {course ? (
            <>
              <div className={s.eyebrow}>
                <course.icon className={s.icon} aria-hidden />
                {t("Program overview", "О программе")}
              </div>
              <h2 id="program-title">{course.title}</h2>
              {course.lessons.map(([name, desc]) => (
                <div key={name} className={s.lesson}>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
              ))}
              <div className={s.project}>
                <h3>{t("Sample project", "Пример проекта")}</h3>
                <p>{course.project}</p>
              </div>
              <div className={s.connect}>
                <a
                  href="#register"
                  onClick={() => {
                    onChoose(course.title);
                    dialog.current?.close();
                  }}
                >
                  {t("Ask about the next class", "Узнать о следующем наборе")}
                </a>
              </div>
              <Contacts />
            </>
          ) : (
            <>
              <h2 id="program-title">{t("Compare programs", "Сравнение программ")}</h2>
              {rows.map(([title, dev, cyber]) => (
                <section key={title}>
                  <h3>{title}</h3>
                  <div className={s.compareGrid}>
                    <p>
                      <b>{tracks.dev.title}</b>
                      {dev}
                    </p>
                    <p>
                      <b>{tracks.cyber.title}</b>
                      {cyber}
                    </p>
                  </div>
                </section>
              ))}
              <div className={s.compareGrid}>
                {keys.map((id) => (
                  <button key={id} className={[s.button, s.outline].join(" ")} onClick={() => show(id)}>
                    {tracks[id].title}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
