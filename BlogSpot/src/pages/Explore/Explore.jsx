
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { deletePost, listActivePosts } from "../../appwrite/postService";
import { deleteImage, getImageViewUrl } from "../../appwrite/storageService";
import "./Explore.css";

const getLoadError = (error) => {
  if (
    [401, 403].includes(Number(error?.code)) ||
    /not authorized|unauthorized/i.test(error?.message || "")
  ) {
    return {
      title: "The story library is temporarily unavailable",
      description:
        "Your account is signed in, but the story service could not complete the request. Please try again, or contact the site owner if the problem continues.",
      isPermissionError: true,
    };
  }

  return {
    title: "We couldn't load the stories",
    description: "Check your connection and try again in a moment.",
    isPermissionError: false,
  };
};

const getPlainText = (content) =>
  new DOMParser()
    .parseFromString(content || "", "text/html")
    .body.textContent.trim();

function Explore() {
  const isAuthenticated = useSelector((state) => state.auth.status);
  const userData = useSelector((state) => state.auth.userData);
  const [posts, setPosts] = useState([]);
  const [loadError, setLoadError] = useState(null);
  const [actionError, setActionError] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingPostId, setDeletingPostId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) return undefined;

    let isActive = true;

    listActivePosts()
      .then(({ rows }) => {
        if (isActive) setPosts(rows);
      })
      .catch((error) => {
        if (isActive) setLoadError(getLoadError(error));
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [isAuthenticated, reloadKey]);

  const visiblePosts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase();

    return posts
      .map((post) => ({ ...post, plainContent: getPlainText(post.content) }))
      .filter((post) => {
        if (!normalizedSearch) return true;

        return [post.title, post.userid, post.plainContent].some((value) =>
          String(value || "").toLocaleLowerCase().includes(normalizedSearch),
        );
      });
  }, [posts, searchTerm]);

  const handleDelete = async (post) => {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) {
      return;
    }

    setActionError("");
    setDeletingPostId(post.$id);

    try {
      await deletePost(post.$id);
      setPosts((currentPosts) =>
        currentPosts.filter((currentPost) => currentPost.$id !== post.$id),
      );

      if (post.imagefeatured) {
        try {
          await deleteImage(post.imagefeatured);
        } catch {
          setActionError(
            "The story was deleted, but its featured image could not be removed. Please remove the file from Appwrite Storage.",
          );
        }
      }
    } catch (error) {
      setActionError(
        Number(error?.code) === 401
          ? "You don't have permission to delete this story."
          : "We couldn't delete this story. Please try again.",
      );
    } finally {
      setDeletingPostId("");
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="explore-page explore-guest-page">
        <header className="explore-heading">
          <p>Discover new ideas</p>
          <h1>Explore stories</h1>
          <span>A reading room for the BlogSpot community.</span>
        </header>

        <section className="explore-state explore-auth-state">
          <span className="explore-state-icon" aria-hidden="true">
            ✦
          </span>
          <p className="explore-auth-eyebrow">Members&apos; reading room</p>
          <h2>Stories are better when shared.</h2>
          <p>
            Sign in or create a free account to read community stories and
            discover your next idea.
          </p>
          <div className="explore-auth-actions">
            <Link className="explore-retry" to="/login">
              Log in
            </Link>
            <Link className="explore-secondary-action" to="/register">
              Create an account
            </Link>
          </div>
        </section>
      </section>
    );
  }

  return (
    <section className="explore-page">
      <header className="explore-heading">
        <p>Discover new ideas</p>
        <h1>Explore stories</h1>
        <span>Fresh perspectives from the BlogSpot community.</span>
      </header>

      {loading && (
        <div className="explore-loading" role="status" aria-live="polite">
          <span className="explore-spinner" aria-hidden="true" />
          <p>Finding stories for you...</p>
        </div>
      )}

      {!loading && loadError && (
        <section className="explore-state explore-error" role="alert">
          <span className="explore-state-icon" aria-hidden="true">!</span>
          <h2>{loadError.title}</h2>
          <p>{loadError.description}</p>
          {loadError.isPermissionError && (
            <details className="explore-permission-help">
              <summary>Are you the site owner?</summary>
              <p>
                In Appwrite Console, allow read access for authenticated users
                on the posts table and published rows. Apply the same permission
                to the storage bucket and existing featured images.
              </p>
            </details>
          )}
          <button
            className="explore-retry"
            type="button"
            onClick={() => {
              setLoadError(null);
              setLoading(true);
              setReloadKey((currentKey) => currentKey + 1);
            }}
          >
            Try again
          </button>
        </section>
      )}

      {actionError && (
        <p className="explore-action-error" role="alert">
          {actionError}
        </p>
      )}

      {!loading && !loadError && posts.length === 0 && (
        <section className="explore-state">
          <span className="explore-state-icon" aria-hidden="true">✦</span>
          <h2>The first story is waiting to be written</h2>
          <p>There are no published stories yet. Start something worth sharing.</p>
          <Link
            className="explore-retry"
            to={userData ? "/create-blog" : "/register"}
          >
            {userData ? "Write the first story" : "Join the community"}
          </Link>
        </section>
      )}

      {!loading && !loadError && posts.length > 0 && (
        <>
          <div className="explore-toolbar">
            <label htmlFor="story-search">Find a story</label>
            <input
              id="story-search"
              type="search"
              placeholder="Search by title, author, or topic"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <p aria-live="polite">
              {visiblePosts.length}{" "}
              {visiblePosts.length === 1 ? "story" : "stories"}
            </p>
          </div>

          {visiblePosts.length === 0 ? (
            <section className="explore-state explore-no-results">
              <h2>No stories found</h2>
              <p>Try a different title, author, or search term.</p>
              <button
                className="explore-retry"
                type="button"
                onClick={() => setSearchTerm("")}
              >
                Clear search
              </button>
            </section>
          ) : (
      <div className="post-grid">
        {visiblePosts.map((post) => (
          <article className="post-card" key={post.$id}>
            {post.imagefeatured && (
              <div className="post-image-frame">
                <img
                  className="post-image"
                  src={getImageViewUrl(post.imagefeatured)}
                  alt=""
                  loading="lazy"
                />
              </div>
            )}
            <div className="post-card-content">
              <h2>
                <Link className="post-title-link" to={`/post/${post.$id}`}>
                  {post.title}
                </Link>
              </h2>
              <p>{post.plainContent.slice(0, 220)}</p>
              <Link className="post-read-link" to={`/post/${post.$id}`}>
                Read story <span aria-hidden="true">↗</span>
              </Link>
              <small>By User ID:{post.userid}</small>
              {userData?.$id === post.userid && (
                <div className="post-actions">
                  <Link
                    className="post-action post-edit-action"
                    to={`/edit-blog/${post.$id}`}
                  >
                    Edit
                  </Link>
                  <button
                    className="post-action post-delete-action"
                    type="button"
                    onClick={() => handleDelete(post)}
                    disabled={deletingPostId === post.$id}
                  >
                    {deletingPostId === post.$id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
          )}
        </>
      )}
    </section>
  );
}

export default Explore;