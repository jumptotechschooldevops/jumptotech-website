"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, LogOut, Menu, SquareTerminal, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/hooks/useAuth";
import { school } from "@/lib/school";
import s from "./School.module.css";

function Brand() {
  return (
    <a href="#home" className={s.brand} aria-label="JumpToTech">
      <Image src="/school/jt.svg" alt="" width={58} height={32} />
      JumpToTech
    </a>
  );
}

export function SchoolHeader() {
  const { lang, toggleLang, t } = useLanguage();
  const { mounted, loggedIn, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const signedIn = mounted && loggedIn;

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 961px)");
    function close() {
      setOpen(false);
    }
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const portal = (
    <>
      <Link href={signedIn ? "/modules/" : "/login/"} className={[s.button, s.portal].join(" ")}>
        <UserRound size={18} aria-hidden />
        {signedIn ? t("My portal", "Мой кабинет") : t("Student portal", "Кабинет студента")}
      </Link>
      {signedIn && (
        <button
          className={s.logout}
          onClick={async () => {
            setOpen(false);
            await logout();
          }}
          aria-label={t("Log out", "Выйти")}
        >
          <LogOut size={19} />
        </button>
      )}
    </>
  );
  return (
    <>
      <a className={s.skip} href="#main">
        {t("Skip to content", "Перейти к содержанию")}
      </a>
      <header
        className={s.topbar}
        ref={header}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <div className={[s.wrap, s.top].join(" ")}>
          <Brand />
          <nav
            aria-label={t("Navigation", "Главное меню")}
            id="school-navigation"
            className={open ? [s.links, s.visible].join(" ") : s.links}
          >
            <a href="#programs">{t("Programs", "Программы")}</a>
            <a href="#labs">{t("Practice labs", "Практика")}</a>
            <a href="#career">Career AI</a>
            <a href="#about">{t("About", "О школе")}</a>
            <a href="#contact">{t("Contact", "Контакты")}</a>
            <div className={s.mobileOptions}>
              {portal}
              <a
                href={school.labs}
                className={[s.button, s.primary].join(" ")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SquareTerminal size={18} aria-hidden />
                {t("Open Labs", "Открыть Labs")}
              </a>
            </div>
          </nav>
          <div className={s.actions}>
            <button
              className={s.locale}
              onClick={toggleLang}
              aria-label={t("Переключить на русский", "Switch to English")}
            >
              <Globe size={18} aria-hidden />
              {lang === "en" ? "RU" : "EN"}
            </button>
            {portal}
            <a href={school.labs} className={s.topLabs} target="_blank" rel="noopener noreferrer">
              <SquareTerminal size={18} aria-hidden />
              Labs
            </a>
            <button
              className={s.menu}
              ref={toggle}
              aria-controls="school-navigation"
              aria-expanded={open}
              aria-label={t("Menu", "Меню")}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export function SchoolFooter() {
  const { t } = useLanguage();
  return (
    <footer className={s.footer}>
      <div className={[s.wrap, s.foot].join(" ")}>
        <Brand />
        <div className={s.textlinks}>
          <Link href="/modules/">{t("Modules", "Модули")}</Link>
          <Link href="/login/">{t("Student portal", "Кабинет студента")}</Link>
          <a href={school.labs} target="_blank" rel="noopener noreferrer">
            JumpToTech Labs
          </a>
          <a href={school.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <Link href="/admin/projects/" prefetch={false}>
            {t("Admin", "Админ")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
