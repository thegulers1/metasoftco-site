"use client";

import { useRef, useState } from "react";
import Image from "./ServiceImage";
import { MsVideo, youTubeId } from "@/components/site-ms/interactive";
import { isVideoUrl } from "@/lib/cloudinary";
import styles from "../ai-photobooth/ai-photobooth.module.css";
import extra from "./service-detail.module.css";
import product from "./product-detail.module.css";

type GalleryImage = { url: string; alt: string };

function galleryFrames(images: GalleryImage[], video: string | null, title: string, en: boolean) {
  const videoLabel = en ? `${title} video` : `${title} deneyim videosu`;
  const unique = new Map<string, GalleryImage>();
  const featured = video?.trim();
  if (featured) unique.set(featured, { url: featured, alt: videoLabel });
  for (const item of images) {
    if (item.url && !unique.has(item.url)) unique.set(item.url, item);
  }

  const frames = [...unique.values()].map((image) => {
    const cloudinary = image.url.includes("/video/upload/");
    return {
      ...image,
      video: image.url === featured || isVideoUrl(image.url) || Boolean(youTubeId(image.url)),
      portraitVideo: image.url.includes("/shorts/"),
      poster: cloudinary
        ? image.url.replace("/video/upload/", "/video/upload/so_0/").replace(/\.[a-z0-9]+(\?|$)/i, ".jpg$1")
        : null,
    };
  });

  const stills = frames.filter((frame) => !frame.video);
  const [firstVideo, ...otherVideos] = frames.filter((frame) => frame.video);
  return firstVideo ? [firstVideo, ...stills, ...otherVideos] : stills;
}

/** All editor-managed images remain reachable; video supports YouTube and direct uploads. */
export default function ServiceGallery({
  images,
  video,
  title,
  locale,
  portrait = false,
  caption,
}: {
  images: GalleryImage[];
  video: string | null;
  title: string;
  locale: "tr" | "en";
  portrait?: boolean;
  caption?: string;
}) {
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const en = locale === "en";
  const frames = galleryFrames(images, video, title, en);
  const frame = frames.find((item) => item.url === selectedUrl) ?? frames[0];
  if (!frame) return null;
  return (
    <div className={`${styles.gallery}${portrait ? ` ${product.portrait}` : ""}`}>
      <div className={`${styles.mainPhoto} ${extra.media} ${frame.portraitVideo ? extra.portraitVideo : !frame.video ? styles.imagePhoto : ""}`}>
        {frame.video ? (
          <MsVideo
            key={frame.url}
            src={
              /\/video\/upload\//.test(frame.url)
                ? frame.url.replace(/\.[a-z0-9]+(\?|$)/i, ".mp4$1")
                : frame.url
            }
            title={frame.alt}
            poster={frame.poster}
            fill
            privacyEnhanced
          />
        ) : (
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            aria-label={en ? "Enlarge selected image" : "Seçili görseli büyüt"}
          >
            <Image
              src={frame.url}
              alt={frame.alt}
              fill
              priority
              sizes="(max-width:700px) 100vw, (max-width:1150px) 48vw, 34vw"
            />
            <span>{en ? "Enlarge image ↗" : "Görseli büyüt ↗"}</span>
          </button>
        )}
      </div>
      {frames.length > 1 && (
        <div
          className={styles.thumbnails}
          aria-label={en ? "Product media" : "Hizmet görselleri ve videoları"}
        >
          {frames.map((item, i) => (
            <button
              type="button"
              key={item.url}
              aria-label={item.video ? item.alt : `${en ? "Image" : "Görsel"} ${i + (frames[0].video ? 0 : 1)}`}
              aria-pressed={frame.url === item.url}
              className={item.video ? styles.videoThumb : undefined}
              onClick={() => setSelectedUrl(item.url)}
            >
              {item.video ? (
                "▶ Video"
              ) : (
                <Image src={item.url} alt={item.alt} fill sizes="90px" />
              )}
            </button>
          ))}
        </div>
      )}
      {caption && <p className={styles.mediaCaption}>{caption}</p>}
      <dialog ref={dialog} className={styles.dialog} aria-label={frame.alt}>
        <form method="dialog">
          <button>{en ? "Close ×" : "Görseli kapat ×"}</button>
        </form>
        {!frame.video && (
          <div>
            <Image src={frame.url} alt={frame.alt} fill sizes="95vw" />
          </div>
        )}
      </dialog>
    </div>
  );
}
