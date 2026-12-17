import styles from "./Search.module.css";

// hooks
import { useFetchDocuments } from "../../hooks/useFetchDocuments";
import { useQuery } from "../../hooks/useQuery";

// components
import PostDetail from "../../components/PostDetail.js/PostDetail";
import { Link } from "react-router-dom";

const Search = () => {
  const query = useQuery();
  const search = query.get("q");

  const { documents: posts } = useFetchDocuments("posts", search);

  return (
    <div className={styles.search_container}>
      <p className={styles.eyebrow}>Resultados da busca</p>
      <h1>“{search}”</h1>
      <div className={styles.post_list}>
        {posts && posts.length === 0 && (
          <>
            <p className={styles.empty_state}>Nenhuma publicação encontrada.</p>
            <Link to="/" className="btn btn-dark">
              Voltar ao início
            </Link>
          </>
        )}
        {posts && posts.map((post) => <PostDetail key={post.id} post={post} />)}
      </div>
    </div>
  );
};

export default Search;