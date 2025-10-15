import BlogList from "./BlogList";
import useFetch from "./useFetch";


const Home = () => {
 const {data:blogs , isPending ,error} = useFetch("/data.json");

    return ( 
        <div className="home">
           {error && <div> {error} </div>}
           {isPending && <div> Loading... </div>}
           {blogs && <BlogList blogs={blogs?.blogs}  title="All Blogs" />}
        </div>
     );
}
 
export default Home