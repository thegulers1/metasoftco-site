import "dotenv/config";
import { prisma } from "../src/lib/db";

// 2026-12-18: "photobooth nedir" (TR) sits at position ~4.7 with 616 impressions
// and 0 clicks in 30 days; the EN page gets ~650 impressions for "photobooth
// meaning" with 0 clicks. The old descriptions answered the definition in the
// snippet itself, so searchers had no reason to click. The new meta promises
// what the snippet cannot give (comparison of types, space needs, delivery,
// rental checklist), all of which the post already covers.
// Idempotent; pass --apply to write. Old values are kept below for rollback.
//
// Old metaTitle:          Photobooth Nedir, Ne Demek? Çeşitleri ve Etkinlikte Kullanımı
// Old metaDescription:    Photobooth (fotoğraf kabini), misafirlerin kendi fotoğrafını çektiği bir etkinlik kioskudur. Türlerini, çalışma biçimini ve etkinliğinize uygun seçeneği keşfedin.
// Old metaTitle_en:       Photo Booth Meaning: What It Is, Types and How It Works
// Old metaDescription_en: A photo booth is a kiosk where guests take their own photos and get an instant print and digital copy. What the word means, the main types and how to choose.

const SLUG = "photobooth-nedir";

const next = {
    metaTitle: "Photobooth Nedir, Ne Demek? Çeşitleri ve Kiralama Rehberi",
    metaDescription:
        "Klasik, mirror, 360 ve AI photobooth farkları; ne kadar alan gerekir, fotoğraflar nasıl teslim edilir ve kiralarken nelere dikkat edilir. Etkinlik örnekleriyle.",
    metaTitle_en: "Photo Booth Meaning: Types, Space Needs and Rental Checklist",
    metaDescription_en:
        "Classic, mirror, 360 and AI photo booths compared: how much space each needs, how guests get their photos and what to check before you rent one for an event.",
};

async function main() {
    const apply = process.argv.includes("--apply");
    const post = await prisma.blogPost.findUnique({
        where: { slug: SLUG },
        select: { id: true, metaTitle: true, metaDescription: true, metaTitle_en: true, metaDescription_en: true },
    });
    if (!post) throw new Error(`Post ${SLUG} not found`);

    for (const [key, value] of Object.entries(next)) {
        const current = post[key as keyof typeof next];
        console.log(`${key} (${value.length} chars)${current === value ? " — unchanged" : ""}\n  old: ${current}\n  new: ${value}`);
    }

    if (!apply) {
        console.log("\nDry run. Pass --apply to write.");
        return;
    }
    await prisma.blogPost.update({ where: { id: post.id }, data: next });
    console.log("\nUpdated.");
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
