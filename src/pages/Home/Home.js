import styles from "./Home.module.css";

//hooks
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useFetchDocuments } from "../../hooks/useFetchDocuments";

//components
import PostDetail from "../../components/PostDetail.js/PostDetail";

const Home = () => {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const { documents: posts, loading } = useFetchDocuments("posts");

  const navigate = useNavigate();
  const allPosts = posts || [];
  const tagCounts = allPosts.reduce((counts, post) => {
    (Array.isArray(post.tagsArray) ? post.tagsArray : []).forEach((tag) => {
      if (typeof tag !== "string") return;

      const normalizedTag = tag.trim().toLowerCase();
      if (normalizedTag) {
        counts.set(normalizedTag, (counts.get(normalizedTag) || 0) + 1);
      }
    });

    return counts;
  }, new Map());
  const popularTags = Array.from(tagCounts.entries())
    .sort(
      ([tagA, countA], [tagB, countB]) =>
        countB - countA || tagA.localeCompare(tagB, "pt-BR")
    )
    .slice(0, 8)
    .map(([tag]) => tag);
  const visiblePosts = selectedTag
    ? allPosts.filter((post) =>
        (Array.isArray(post.tagsArray) ? post.tagsArray : []).some(
          (tag) =>
            typeof tag === "string" && tag.trim().toLowerCase() === selectedTag
        )
      )
    : allPosts;

  const handleSubmit = (e) => {
    e.preventDefault();

    const searchTerm = query.trim();
    if (searchTerm) {
      return navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <div className={styles.home}>
      <header className={styles.intro}>
        <div className={styles.intro_copy}>
          <p className={styles.eyebrow}>Fé · tradição · comunidade</p>
          <h1>Um espaço para cultivar a fé</h1>
          <p className={styles.lede}>
            Reflexões, histórias e ensinamentos católicos para acompanhar você
            no dia a dia.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.search_form} role="search">
          <label className={styles.visually_hidden} htmlFor="post-search">
            Buscar publicações por tema
          </label>
          <input
            id="post-search"
            type="search"
            placeholder="Buscar por tema ou tag..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" aria-label="Buscar publicações">
            Buscar
          </button>
        </form>
      </header>

      <section className={styles.posts_section} aria-labelledby="posts-heading">
        <div className={styles.section_heading}>
          <div>
            <p className={styles.eyebrow}>Do nosso blog</p>
            <h2 id="posts-heading">Publicações recentes</h2>
          </div>
          {visiblePosts.length > 0 && (
            <span className={styles.post_count}>
              {visiblePosts.length}{" "}
              {visiblePosts.length === 1 ? "publicação" : "publicações"}
            </span>
          )}
        </div>

        {popularTags.length > 0 && (
          <div
            className={styles.topic_filter}
            role="group"
            aria-label="Filtrar por tema"
          >
            <span className={styles.topic_label}>Explore por tema</span>
            <div className={styles.topic_buttons}>
              <button
                type="button"
                className={`${styles.topic_button} ${
                  selectedTag === "" ? styles.topic_button_active : ""
                }`}
                aria-pressed={selectedTag === ""}
                onClick={() => setSelectedTag("")}
              >
                Todos
              </button>
              {popularTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={`${styles.topic_button} ${
                    selectedTag === tag ? styles.topic_button_active : ""
                  }`}
                  aria-pressed={selectedTag === tag}
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={styles.container_home}>
          {loading && <p className={styles.status}>Carregando publicações...</p>}
          {!loading &&
            visiblePosts.map((post) => <PostDetail key={post.id} post={post} />)}
          {!loading && posts && visiblePosts.length === 0 && selectedTag && (
            <div className={styles.noposts}>
              <p>Nenhuma publicação encontrada neste tema.</p>
              <button
                type="button"
                className={styles.clear_filter}
                onClick={() => setSelectedTag("")}
              >
                Mostrar todos os temas
              </button>
            </div>
          )}
          {!loading && posts && posts.length === 0 && (
            <div className={styles.noposts}>
              <p>Ainda não há publicações por aqui.</p>
              <Link to="/posts/create" className="a_home">
                Criar primeira publicação
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;