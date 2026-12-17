import styles from "./PostDetail.module.css";
import { Link } from "react-router-dom";
import { useState } from "react";

const PostDetail = ({ post }) => {
  const [imageUnavailable, setImageUnavailable] = useState(!post.image);
  const createdAt = typeof post.createdAt?.toDate === "function"
    ? post.createdAt.toDate()
    : post.createdAt
      ? new Date(post.createdAt)
      : null;
  const publishedAt =
    createdAt && !Number.isNaN(createdAt.getTime()) ? createdAt : null;
  const summary =
    typeof post.body === "string"
      ? post.body.trim().replace(/\s+/g, " ")
      : "";
  const excerpt =
    summary.length > 150 ? `${summary.slice(0, 147).trimEnd()}…` : summary;

  return (
    <Link
      to={`/posts/${post.id}`}
      className={styles.post_card}
      data-post-card
      aria-label={`Abrir publicação: ${post.title}`}
    >
      <span className={styles.image_frame}>
        {!imageUnavailable ? (
          <img
            src={post.image}
            alt=""
            className={styles.image}
            loading="lazy"
            onError={() => setImageUnavailable(true)}
          />
        ) : (
          <span className={styles.image_fallback} aria-hidden="true">
            <span className={styles.fallback_mark}>†</span>
            <span className={styles.fallback_name}>Catholicam</span>
            <span className={styles.fallback_caption}>
              Imagem indisponível
            </span>
          </span>
        )}
      </span>

      <span className={styles.content}>
        <span className={styles.metadata}>
          {post.createdBy && (
            <span className={styles.createdby}>Por @{post.createdBy}</span>
          )}
          {post.createdBy && publishedAt && (
            <span className={styles.metadata_separator} aria-hidden="true">
              ·
            </span>
          )}
          {publishedAt && (
            <time className={styles.published_at} dateTime={publishedAt.toISOString()}>
              {publishedAt.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </time>
          )}
        </span>

        <span className={styles.title}>{post.title}</span>
        {excerpt && <span className={styles.summary}>{excerpt}</span>}

        <span className={styles.tags}>
          {(post.tagsArray || []).map((tag) => (
            <span className={styles.tag} key={tag}>
              #{tag}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
};

export default PostDetail;