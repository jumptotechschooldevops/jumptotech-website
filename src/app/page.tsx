"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SchoolHeader, SchoolFooter } from "@/components/school/Navigation";
import { Programs, Contacts } from "@/components/school/Programs";
import { Labs, OpenLabs, Career } from "@/components/school/Practice";
import { Community } from "@/components/school/Community";
import s from "@/components/school/School.module.css";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [program, setProgram] = useState("");

  return (
    <div className={s.school} id="home" lang={lang}>
      <SchoolHeader />
      <main id="main">
        <div className={s.surface}>
          <section className={s.hero}>
            <div className={[s.wrap, s.heroIn].join(" ")}>
              <div className={s.copy}>
                <div className={s.eyebrow}>
                  <i className={s.signal} aria-hidden />
                  {t("Live online bootcamps", "Онлайн-обучение с преподавателем")}
                </div>
                <h1>
                  DevOps &amp;
                  <br />
                  <span>Cybersecurity</span>
                </h1>
                <p>
                  {t(
                    "Build cloud infrastructure or learn to defend it. Get hands-on experience in live classes and guided labs.",
                    "Создавайте облачную инфраструктуру или учитесь её защищать. Разбирайте задачи на занятиях и закрепляйте навыки в Labs.",
                  )}
                </p>
                <div className={s.buttons}>
                  <a href="#programs" className={[s.button, s.primary].join(" ")}>
                    {t("Explore programs", "Программы")}
                  </a>
                  <OpenLabs />
                </div>
              </div>
              <div className={s.art} aria-hidden>
                <Image alt="" src="/school/cloud-and-shield.webp" width={1536} height={1024} preload />
              </div>
            </div>
          </section>
          <Programs onChoose={setProgram} />
          <Labs />
          <Career />
          <section className={s.about} id="about">
            <div className={[s.wrap, s.split].join(" ")}>
              <div className={s.sectionText}>
                <h2>{t("About JumpToTech", "О школе JumpToTech")}</h2>
                <p>
                  {t(
                    "Aisalkyn Aidarova founded JumpToTech to help people enter tech through practical projects. See what students build and meet the founder.",
                    "Айсалкын Айдарова основала JumpToTech, чтобы помочь людям освоить новую профессию в IT через практические проекты. Познакомьтесь с основательницей и посмотрите работы студентов.",
                  )}
                </p>
                <div className={s.textlinks}>
                  <Link href="/founder/">{t("Meet the founder", "Об основательнице")}</Link>
                  <Link href="/student-projects/">{t("Student projects", "Проекты студентов")}</Link>
                  <Link href="/certifications/">{t("Certification prep", "Сертификации")}</Link>
                </div>
              </div>
              <div className={s.reach} id="contact">
                <h3>{t("Interested in joining?", "Хотите учиться у нас?")}</h3>
                <p>
                  {t(
                    "Ask us about the next class, tuition or Labs access.",
                    "Спросите о следующем наборе, стоимости или доступе к Labs.",
                  )}{" "}
                  <a className={s.inlineLink} href="#register">
                    {t("Enrollment form", "Заявка на обучение")}
                  </a>
                </p>
                <Contacts />
              </div>
            </div>
          </section>
        </div>
        <RegistrationForm program={program} onProgramChange={setProgram} />
        <Community />
      </main>
      <SchoolFooter />
    </div>
  );
}
