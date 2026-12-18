import Image from "next/image";
import Link from "next/link";
import { eventwink } from "@/lib/eventwink";
import styles from "./services-showcase.module.css";

const showcases = [
    {
        title: "Kurumsal etkinlikler",
        description: "Lansman, gala ve şirket buluşmaları için markanıza özel deneyimler.",
        project: "Turkcell Kıdem Ödülleri · RoboPhoto",
        photo: "/images/services-showcase/turkcell-robophoto.webp",
        href: "/hizmetler/kurumsal-etkinlik-teknolojisi",
    },
    {
        title: "Fuar ve stant aktivasyonları",
        description: "Ziyaretçiyi standınıza çeken ve katılımı ölçmenize yardımcı olan deneyimler.",
        project: "Castrol EDGE · AI Photo Kiosk",
        photo: "/images/services-showcase/castrol-ai-kiosk.webp",
        href: "/hizmetler/fuar-aktivasyonlari",
    },
];

function Arrow() {
    return <span className={styles.arrow} aria-hidden="true">↗</span>;
}

export default function ServicesShowcase() {
    return (
        <section className={`ms-section ${styles.section}`} aria-labelledby="event-contexts">
            <h2 id="event-contexts" className="ms-h2">Etkinliğinize göre çözümler</h2>
            <div className={styles.grid}>
                {showcases.map((item) => (
                    <Link key={item.href} href={item.href} className={styles.feature}>
                        <div className={styles.media}>
                            <Image src={item.photo} alt="" fill unoptimized sizes="(max-width: 700px) 94vw, 48vw" />
                            <span className={styles.caption}>{item.project}</span>
                        </div>
                        <div className={styles.details}>
                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                            <Arrow />
                        </div>
                    </Link>
                ))}
            </div>
            <Link href={eventwink.path} className={styles.product}>
                <div className={styles.productDetails}>
                    <Image className={styles.logo} src="/images/eventwink/logo.svg" alt="EventWink" width={190} height={31} unoptimized />
                    <h3>Deneyimi kendi cihazınızda çalıştırın.</h3>
                    <p>AI Photobooth, canlı mozaik ve oyunlar. Tek etkinlik için veya abonelikle.</p>
                    <span className={styles.productLabel}>EventWink’i inceleyin <Arrow /></span>
                </div>
                <div className={styles.productMedia} aria-hidden="true">
                    <Image src="/images/eventwink/mosaic.webp" alt="" fill unoptimized sizes="(max-width: 700px) 92vw, 35vw" />
                </div>
            </Link>
        </section>
    );
}
