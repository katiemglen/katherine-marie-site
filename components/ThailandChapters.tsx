"use client";

import { useId, useState } from "react";
import Link from "next/link";
import styles from "./ThailandChapters.module.css";

export interface ChapterPost {
  slug: string;
  title: string;
  date: string;
  image?: string;
  badge: string;
}

export interface Chapter {
  location: string;
  posts: ChapterPost[];
}

export default function ThailandChapters({ chapters }: { chapters: Chapter[] }) {
  const id = useId();
  // Start at the beginning of the trip; readers can open any combination of chapters.
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });

  return (
    <div className={styles.chapters}>
      {chapters.map((chapter, index) => {
        const isOpen = Boolean(open[index]);
        const first = chapter.posts[0];
        const last = chapter.posts[chapter.posts.length - 1];
        const panelId = id + "-chapter-" + index;
        const buttonId = panelId + "-button";
        return (
          <div className={styles.chapter} key={first.slug}>
            <h3 className={styles.chapterHeading}>
              <button
                type="button"
                id={buttonId}
                className={styles.summary}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen((prev) => ({ ...prev, [index]: !prev[index] }))}
              >
                {first.image ? (
                  <img src={first.image} alt="" className={styles.chapterImage} />
                ) : (
                  <span className={styles.chapterImage} aria-hidden="true" />
                )}
                <span className={styles.chapterText}>
                  <span className={styles.location}>{chapter.location}</span>
                  <span className={styles.chapterMeta}>
                    {chapter.posts.length} {chapter.posts.length === 1 ? "story" : "stories"}
                    {" · "}
                    {first.badge}
                    {chapter.posts.length > 1 && first.badge !== last.badge ? " – " + last.badge : ""}
                  </span>
                </span>
                <span className={styles.toggle} aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={styles.panel + (isOpen ? " " + styles.panelOpen : "")}
            >
              <div className={styles.clip}>
                <div className={styles.rows}>
                  {chapter.posts.map((post) => (
                    <Link key={post.slug} href={"/posts/" + post.slug} className={styles.row}>
                      {post.image ? (
                        <img src={post.image} alt="" className={styles.thumb} loading="lazy" />
                      ) : (
                        <span className={styles.thumb} aria-hidden="true" />
                      )}
                      <span className={styles.rowText}>
                        <span className={styles.meta}>
                          <span className={styles.badge}>{post.badge}</span>
                          <time dateTime={post.date.slice(0, 10)}>
                            {new Date(post.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </time>
                        </span>
                        <span className={styles.title}>{post.title}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
