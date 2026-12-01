
import { useEffect, useState } from "react";
import blogs from "../../../data/blog";
import { toast } from "react-toastify";
import { getBlog, likeBlog } from "../homeService/homeService";
import { Link, useNavigate } from "react-router-dom";
import { RiGeminiFill } from "react-icons/ri";

function Home() {
  const [blogList, setBlogList] = useState([]);
  let [likeLoading,setLikeLoading]=useState(false)
  const [activeCategory, setActiveCategory] = useState("All");
  let navigate = useNavigate()

  const categories = [
    "All",
    "Technology",
    "Lifestyle",
    "Travel",
    "Business",
    "Health",
  ];

  const handleLike = async (id) => {
    if(likeLoading){
      return ;
    }
    setLikeLoading(true)
    try {
      // api call  
      let response = await likeBlog(id)
      console.log(response)
      if (response.message == "like success" || response.message == "unlike success") {
        console.log(blogList)
        setBlogList((prev) =>
          prev.map((blog) =>
            blog._id === id
              ? {
                ...blog,
                isLiked: !blog.isLiked,
                likeCount: blog.isLiked
                  ? blog.likeCount - 1
                  : blog.likeCount + 1,
              }
              : blog
          )
        );
      } else {
        toast(response.message)
      }

    } catch (e) {
      toast(`"error :${e}`)
    }finally{
      setLikeLoading(false)
    }

  };

  async function getblog() {
    try {
      let response = await getBlog()
      console.log(response)
      if (response.message == 'success') {
        setBlogList(response.posts)
      }

    } catch (e) {
      toast.error(`error $e`)
    }
  }


  useEffect(() => {
    // call
    getblog()
  }, [])

  // useEffect(()=>{
  //   getblog()
  // },[])

  // const filteredBlogs =
  //   activeCategory === "All"
  //     ? blogList
  //     : blogList.filter(
  //         (blog) => blog.category === activeCategory
  //       );
  function blogDetial(id) {
    navigate(`/blog/${id}`)

  }

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="bg-gray-900 text-white py-24 px-6 text-center">
        <span className="text-blue-400 font-semibold uppercase tracking-widest">
          Welcome to our blog
        </span>

        <h1 className="text-4xl md:text-6xl font-bold mt-4">
          Stories, Ideas & Inspiration
        </h1>

        <p className="text-gray-300 max-w-2xl mx-auto mt-6 text-lg">
          Explore interesting articles, discover new ideas,
          and stay updated with the latest trends.
        </p>

        <a
          href="#blogs"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-semibold"
        >
          Explore Blogs
        </a>
      </section>

      {/* BLOG SECTION */}
      <section id="blogs" className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Latest Blogs
          </h2>
          <p className="text-gray-500 mt-3">
            Discover our latest articles and stories.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {blogList.map((blog) => (
            <article

              key={blog._id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <span className="text-sm text-blue-600 font-semibold">
                  {blog.category || "Blog"}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mt-3">
                  {blog.title}
                </h3>

                <p className="text-gray-500 mt-3 line-clamp-3">
                  {blog.description}
                </p>

                <p className="text-gray-400 text-sm mt-4">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </p>

                <div className="flex items-center justify-between border-t mt-5 pt-4">

                  <div className="flex gap-4 text-gray-500">
                    <div>
                      <button
                        onClick={() => handleLike(blog._id)}
                        className={`flex items-center gap-2 ${blog.isLiked
                            ? "text-red-500"
                            : "text-gray-500"
                          }`}
                      >
                        {blog.isLiked ? "❤️" : "🤍"}
                        {blog.likeCount}
                      </button>

                      {/* <span>
                      💬 {blog.commentCount}
                    </span> */}
                    </div>

                    <span className="text-sm text-gray-400">
                      {blog.isLiked ? "Liked" : ""}
                    </span>

                  </div>
                  <button onClick={() => blogDetial(blog._id)} >view</button>
                </div>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* CATEGORY SECTION AT BOTTOM */}
      <section className="bg-white py-16 px-6 border-t">
        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-gray-900">
            Explore Categories
          </h2>

          <p className="text-gray-500 mt-3 mb-8">
            Find articles based on your interests.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full border font-medium transition ${activeCategory === category
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-blue-50"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>
      </section>

     <div className="fixed right-5 bottom-5 z-50 
                bg-gray-900 p-3 rounded-full 
                shadow-lg shadow-purple-500/30
                animate-bounce
                hover:scale-110 transition-transform duration-300
                cursor-pointer">
  <Link to='/chatbot'>
  <RiGeminiFill  className="text-white text-2xl animate-pulse" />
  </Link>
</div>
    </div>
  );
}

export default Home;
