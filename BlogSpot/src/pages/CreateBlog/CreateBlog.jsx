import { useEffect, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { Permission, Role } from "appwrite";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createPost, getPost, updatePost } from "../../appwrite/postService";
import {
  deleteImage,
  getImageViewUrl,
  uploadImage,
} from "../../appwrite/storageService";
import { sanitizeRichText } from "../../utils/sanitizeRichText";
import "./CreateBlog.css";

function CreateBlog() {
  const userData = useSelector((state) => state.auth.userData);
  const { postId } = useParams();
  const isEditing = Boolean(postId);
  const [currentPost, setCurrentPost] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(isEditing);
  const navigate = useNavigate();

  useEffect(() => {
    if (!postId) return undefined;

    let isActive = true;
    getPost(postId)
      .then((post) => {
        if (!isActive) return;
        if (post.userid !== userData?.$id) {
          navigate("/explore", { replace: true });
          return;
        }

        setCurrentPost(post);
        setTitle(post.title || "");
        setContent(post.content || "");
      })
      .catch((loadError) => {
        if (isActive) {
          setError(loadError.message || "Unable to load this post.");
        }
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [navigate, postId, userData?.$id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    let uploadedImageId;
    let postSaved = false;

    try {
      if (!title.trim()) {
        throw new Error("Please enter a title for your post.");
      }

      const safeContent = sanitizeRichText(content);
      const plainContent = new DOMParser()
        .parseFromString(safeContent, "text/html")
        .body.textContent.trim();
      if (!plainContent) {
        throw new Error("Please add some content to your post.");
      }

      if (image && !image.type.startsWith("image/")) {
        throw new Error("Please choose an image file.");
      }

      let imagefeatured;
      if (image) {
        const uploadedImage = await uploadImage(image, [
          Permission.read(Role.users()),
          Permission.update(Role.user(userData.$id)),
          Permission.delete(Role.user(userData.$id)),
        ]);
        uploadedImageId = uploadedImage.$id;
        imagefeatured = uploadedImage.$id;
      }

      const postData = {
        title: title.trim(),
        content: safeContent,
        status: "active",
        userid: userData.$id,
        ...(imagefeatured && { imagefeatured }),
      };

      if (isEditing) {
        const updates = {
          title: postData.title,
          content: postData.content,
          ...(imagefeatured && { imagefeatured }),
        };
        await updatePost(postId, updates);
        postSaved = true;
        setCurrentPost((post) => ({ ...post, ...updates }));

        if (imagefeatured && currentPost.imagefeatured) {
          try {
            await deleteImage(currentPost.imagefeatured);
          } catch (cleanupError) {
            console.error(
              "Post updated, but the previous image could not be removed:",
              cleanupError,
            );
            setError(
              "Post updated, but its previous image could not be removed.",
            );
            return;
          }
        }
      } else {
        await createPost(postData);
        postSaved = true;
      }

      navigate("/explore");
    } catch (submitError) {
      if (uploadedImageId && !postSaved) {
        try {
          await deleteImage(uploadedImageId);
        } catch (cleanupError) {
          console.error("Unable to remove the unused uploaded image:", cleanupError);
        }
      }

      setError(submitError.message || "Unable to publish your post.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <p className="create-blog-message">Loading post...</p>;
  }

  if (isEditing && !currentPost) {
    return (
      <section className="create-blog-page">
        <p className="create-blog-error" role="alert">
          {error || "This post could not be found."}
        </p>
        <Link to="/explore">Back to Explore</Link>
      </section>
    );
  }

  return (
    <section className="create-blog-page">
      <div className="create-blog-heading">
        <p>Share your story</p>
        <h1>{isEditing ? "Edit your blog" : "Create a blog"}</h1>
      </div>

      <form className="create-blog-form" onSubmit={handleSubmit}>
        <label className="blog-field">
          <span>Title</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={255}
            required
          />
        </label>

        <label className="blog-field">
          <span>{isEditing ? "Replace featured image" : "Featured image"}</span>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setImage(event.target.files?.[0] || null)}
          />
        </label>

        {isEditing && currentPost.imagefeatured && (
          <div className="current-post-image">
            <span>Current featured image</span>
            <img
              src={getImageViewUrl(currentPost.imagefeatured)}
              alt=""
            />
          </div>
        )}

        <div className="blog-field">
          <span>Content</span>
          <Editor
            apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
            value={content}
            onEditorChange={setContent}
            init={{
              height: 420,
              menubar: false,
              plugins: "lists link table code help wordcount",
              toolbar:
                "undo redo | blocks | bold italic | bullist numlist | link | removeformat",
            }}
          />
        </div>

        {error && (
          <p className="create-blog-error" role="alert">
            {error}
          </p>
        )}

        <button
          className="create-blog-submit"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? isEditing
              ? "Saving..."
              : "Publishing..."
            : isEditing
              ? "Save changes"
              : "Publish blog"}
        </button>
      </form>
    </section>
  );
}

export default CreateBlog;
