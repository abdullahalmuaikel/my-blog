// BlogDetails.js
import { useHistory, useParams } from "react-router-dom/cjs/react-router-dom.min";
import useFetch from "./useFetch";

const BlogDetails = () => {
  const { id } = useParams();
  const { data: allData, isPending, error } = useFetch("/data.json"); // <-- declare once
  const blog = allData?.blogs?.find(b => String(b.id) === String(id)); // <-- derive after

  const history = useHistory();

  const handelClick = () => {
    alert("Demo mode: deleting is disabled on static site.");
    // history.push('/'); // optional
  };

  return (
    <div className="blog-details">
      {isPending && <div>Loading...</div>}
      {error && <div>{error}</div>}
      {blog && (
        <article>
          <h2>{blog.title}</h2>
          <p>Written By {blog.author}</p>
          <div>{blog.body}</div>

        </article>
      )}
    </div>
  );
};

export default BlogDetails;
