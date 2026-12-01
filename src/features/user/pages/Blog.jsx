
// import React, { useEffect, useState } from 'react'
// import { blogsSearch } from '../homeService/homeService'

// function Blog() {
//   const [search, setSearch] = useState('')
//   const [category, setCategory] = useState('')
//   const [blogs, setBlogs] = useState([])
  
//   let searchblog=async ()=>{
//     try{
//       let response=await blogsSearch(search,category)
//       console.log(response)
//       if(response.message=="success"){
//         setBlogs(response.post)
//       }
//       console.log(response.post)

//     }catch(e){
//       console.log('error :',e)
//     }
//   }

//   useEffect(()=>{
//     searchblog()
//   },[])

//   return (
//     <div className=" bg-gray-50 px-4 py-12 sm:px-6 lg:px-12">

//       {/* Header */}
//       <div className="mx-auto max-w-7xl">
//         <div className="mb-10 text-center">
//           <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
//             Our Blog
//           </h1>
//           <p className="mt-4 text-gray-500">
//             Discover the latest articles, tutorials and insights.
//           </p>
//         </div>

//         {/* Search Bar */}
//         <div className="mx-auto mb-12 max-w-xl">
//           <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
//             <svg
//               className="h-5 w-5 text-gray-400"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="m21 21-4.35-4.35M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z"
//               />
//             </svg>

//             <input
//               type="text"
//               placeholder="Search blogs..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full border-none bg-transparent px-3 py-4 text-gray-700 outline-none placeholder:text-gray-400"
//             />
//           </div>
//         </div>

//         {/* Blog Cards */}
//         <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           {blogs.map((blog) => (
//             <div
//               key={blog.id}
//               className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
//             >
//               <div className="overflow-hidden">
//                 <img
//                   src={blog.image}
//                   alt={blog.title}
//                   className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
//                 />
//               </div>

//               <div className="p-6">
//                 <div className="mb-3 flex items-center justify-between">
//                   <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
//                     {blog.category}
//                   </span>
//                   <span className="text-sm text-gray-400">
//                     {blog.date}
//                   </span>
//                 </div>

//                 <h2 className="mb-3 text-xl font-bold text-gray-900 transition hover:text-blue-600">
//                   {blog.title}
//                 </h2>

//                 <p className="mb-5 text-sm leading-6 text-gray-500">
//                   {blog.description}
//                 </p>

//                 <button className="font-semibold text-blue-600 transition hover:text-blue-800">
//                   Read More →
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Empty State */}
//         {blogs.length === 0 && (
//           <div className="py-16 text-center">
//             <h2 className="text-xl font-semibold text-gray-700">
//               No blogs found
//             </h2>
//             <p className="mt-2 text-gray-500">
//               Try searching with a different keyword.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default Blog




import React, { useEffect, useState } from 'react'
import { blogsSearch } from '../homeService/homeService'

function Blog() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch blogs
  const searchblog = async () => {
    try {
      setLoading(true)

      const response = await blogsSearch(search, category)

      if (response.message === 'success') {
        setBlogs(response.post || [])
      } else {
        setBlogs([])
      }

    } catch (e) {
      console.log('Error:', e)
      setBlogs([])
    } finally {
      setLoading(false)
    }
  }

  // Load all blogs initially
  useEffect(() => {
    searchblog()
  }, [])

  // Apply filters
  const handleFilter = () => {
    searchblog()
  }

  // Reset filters
  const handleReset = () => {
    setSearch('')
    setCategory('')

    // Fetch all blogs
    const fetchAll = async () => {
      try {
        setLoading(true)
        const response = await blogsSearch('', '')

        if (response.message === 'success') {
          setBlogs(response.post || [])
        } else {
          setBlogs([])
        }
      } catch (e) {
        console.log('Error:', e)
        setBlogs([])
      } finally {
        setLoading(false)
      }
    }

    fetchAll()
  }

  return (
    <div className="bg-gray-50 px-4 py-12 sm:px-6 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Our Blog
          </h1>

          <p className="mt-4 text-gray-500">
            Discover the latest articles, tutorials and insights.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mx-auto mb-12 max-w-4xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* Search by Title */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search by Title
              </label>

              <input
                type="text"
                placeholder="Search blogs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Select Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">All Categories</option>
                <option value="Technology">Technology</option>
                <option value="Programming">Programming</option>
                <option value="Web Development">Web Development</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Business">Business</option>
                <option value="Education">Education</option>
                <option value="Health">Health</option>
                <option value="Travel">Travel</option>
              </select>
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">

            <button
              onClick={handleFilter}
              disabled={loading}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Applying...' : 'Apply Filter'}
            </button>

            <button
              onClick={handleReset}
              disabled={loading}
              className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              Reset Filters
            </button>

          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center text-gray-500">
            Loading blogs...
          </div>
        )}

        {/* Blog Cards */}
        {!loading && blogs.length > 0 && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">

                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                      {blog.category}
                    </span>

                    <span className="text-sm text-gray-400">
                      {blog.date}
                    </span>
                  </div>

                  <h2 className="mb-3 text-xl font-bold text-gray-900 transition hover:text-blue-600">
                    {blog.title}
                  </h2>

                  <p className="mb-5 text-sm leading-6 text-gray-500">
                    {blog.description}
                  </p>

                  <button className="font-semibold text-blue-600 transition hover:text-blue-800">
                    Read More →
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && blogs.length === 0 && (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              No blogs found
            </h2>

            <p className="mt-2 text-gray-500">
              Try a different title or category.
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default Blog
