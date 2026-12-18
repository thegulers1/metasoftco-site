"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { phase2LocaleFromPath } from "@/lib/phase2";
import { vatBenefit } from "@/lib/vat-benefit";
import styles from "./vat-benefit.module.css";

export default function VatBenefit({ compact = false, locale: suppliedLocale }: { compact?: boolean; locale?: "tr" | "en" }) {
  const pathname = usePathname();
  const locale = suppliedLocale ?? phase2LocaleFromPath(pathname);
  const copy = vatBenefit[locale];

  if (compact) {
    return <p className={styles.badge}><span aria-hidden="true">✦</span> {copy.badge}</p>;
  }

  return (
    <section id="kdv-avantaji" className={styles.section} aria-labelledby="kdv-avantaji-baslik">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.kicker}>{copy.kicker}</p>
          <h2 id="kdv-avantaji-baslik" className={styles.title}>{copy.title}</h2>
          <p className={styles.description}>{copy.description}</p>
          <p className={styles.note}>{copy.note}</p>
          <Link className={styles.cta} href={locale === "en" ? "/en/contact" : "/iletisim"}>{copy.cta} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.visual}>
          <strong className={styles.number}>{locale === "tr" ? "%0" : "0%"}</strong>
          <p>{locale === "tr" ? "İstisna kapsamındaki yazılımlarda KDV" : "VAT on qualifying software"}</p>
        </div>
      </div>
    </section>
  );
}
