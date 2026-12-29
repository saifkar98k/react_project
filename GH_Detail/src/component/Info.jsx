
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Info.css";

function Info() {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
async function fetchData() {
      try {
        setLoading(true);
        setError("");
        setData(null);

        const response = await fetch(
          `https://api.github.com/users/${id}`
        );

        if (!response.ok) {
          throw new Error("GitHub user not found!");
        }

        const result = await response.json();

        setData(result);

      } catch (error) {
        setError(error.message);

      } finally {
        setLoading(false);
      }
    }

  useEffect(() => {fetchData();
  }, [id]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="card">
      <h1>{data.login}</h1>

      <img
        src={data.avatar_url}
        width="150"
        alt="GitHub avatar"
      />

      <h3>
        Followers: {data.followers}
        {" "}Following: {data.following}
      </h3>

      {data.bio ? (
        <>
          <h3>Bio:</h3>
          <p>{data.bio}</p>
        </>
      ) : (
        <p>No bio available</p>
      )}
    </div>
  );
}

export default Info;
