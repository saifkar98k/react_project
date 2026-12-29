import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPost } from "../../appwrite/postService";
import { getImageViewUrl } from "../../appwrite/storageService";
import { sanitizeRichText } from "../../utils/sanitizeRichText";
import "./PostDetail.css";

function PostDetail() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    getPost(postId)
      .then((result) => {
        if (isActive) setPost(result);
      })
      .catch((loadError) => {
        if (isActive) {
          setError(loadError.message || "Unable to load this story.");
        }
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [postId]);

  if (loading) {
    return <p className="post-detail-message">Loading story...</p>;
  }

  if (error || !post || post.status !== "active") {
    return (
      <section className="post-detail-message">
        <h1>Story unavailable</h1>
        <p>{error || "This story may have been removed or is no longer public."}</p>
        <Link to="/explore">Back to Explore</Link>
      </section>
    );
  }

  return (
    <article className="post-detail">
      <Link className="post-detail-back" to="/explore">
        ← Explore stories
      </Link>
      {post.imagefeatured && (
        <img
          className="post-detail-image"
          src={getImageViewUrl(post.imagefeatured)}
          alt=""
        />
      )}
      <header className="post-detail-header">
        <p className="post-detail-eyebrow">A story from BlogSpot</p>
        <h1>{post.title}</h1>
        <p className="post-detail-byline">
          Written by {post.userid}
          {post.$createdAt &&
            ` · ${new Date(post.$createdAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}`}
        </p>
      </header>
      <div
        className="post-rich-content"
        dangerouslySetInnerHTML={{ __html: sanitizeRichText(post.content) }}
      />
    </article>
  );
}

export default PostDetail;
