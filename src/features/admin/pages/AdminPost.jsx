
import React, { useEffect, useState } from 'react'
import { blogService } from '../adminServices/adminServices'
import { toast } from 'react-toastify'

function AdminPost() {

  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(false)
  const [editId, setEditId] = useState(null)
  const [updating, setUpdating] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    category: '',
  })

  // GET ALL BLOGS
  const getBlogs = async () => {
    try {
      setLoading(true)

      const response = await blogService.getblog()

      setBlogs(response.posts || response)

    } catch (error) {
      console.log(error)
      toast.error('Failed to fetch blogs')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getBlogs()
  }, [])

  // DELETE BLOG
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) {
      return
    }

    try {
      await blogService.deleteBlog(id)

      toast.success('Blog deleted successfully')

      setBlogs(prev => prev.filter(blog => blog._id !== id))

    } catch (error) {
      console.log(error)
      toast.error('Failed to delete blog')
    }
  }

  // OPEN EDIT MODAL
  const handleEdit = (blog) => {
    setEditId(blog._id)

    setFormData({
      title: blog.title || '',
      description: blog.description || '',
      image: blog.image || '',
      category: blog.category || '',
    })
  }

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // CLOSE MODAL
  const handleCancel = () => {
    setEditId(null)

    setFormData({
      title: '',
      description: '',
      image: '',
      category: '',
    })
  }

  // UPDATE BLOG
  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      setUpdating(true)

      const response = await blogService.updateBlog(editId, formData)

      if (response.message === 'success') {
        toast.success('Blog updated successfully')

        setEditId(null)

        getBlogs()
      } else {
        toast.error('Blog update failed')
      }

    } catch (error) {
      console.log(error)
      toast.error('Failed to update blog')
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="min-h-screen">

      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Manage Blog Posts
      </h1>

      {/* BLOG LIST */}
      {loading ? (

        <p className="text-center text-gray-500">
          Loading blogs...
        </p>

      ) : blogs.length === 0 ? (

        <p className="rounded-lg bg-white p-6 text-center text-gray-500">
          No blogs found.
        </p>

      ) : (

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {blogs.map((blog) => (

            <div
              key={blog._id}
              className="overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-lg"
            >

              <img
                src={blog.image}
                alt={blog.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">

                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                  {blog.category}
                </span>

                <h2 className="mt-3 text-xl font-bold text-gray-800">
                  {blog.title}
                </h2>

                <p className="mt-2 line-clamp-3 text-gray-600">
                  {blog.description}
                </p>

                <div className="mt-5 flex gap-3">

                  <button
                    onClick={() => handleEdit(blog)}
                    className="flex-1 rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="flex-1 rounded-lg bg-red-600 py-2 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>

          ))}

        </div>
      )}

      {/* EDIT MODAL */}
      {editId && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl md:p-8">

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={handleCancel}
              className="absolute right-5 top-5 text-2xl font-bold text-gray-500 hover:text-red-600"
            >
              &times;
            </button>

            <h2 className="mb-2 text-2xl font-bold text-gray-800">
              Update Blog
            </h2>

            <p className="mb-6 text-sm text-gray-500">
              Edit your blog details below.
            </p>

            <form onSubmit={handleUpdate} className="space-y-5">

              {/* TITLE */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Blog Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Blog Title"
                  required
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* CATEGORY */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                >
                  <option value="">Select Category</option>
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

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Description"
                  rows="5"
                  required
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* IMAGE */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Image URL"
                  required
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* IMAGE PREVIEW */}
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Preview"
                  className="h-40 w-full rounded-lg object-cover"
                />
              )}

              {/* BUTTONS */}
              <div className="flex gap-3 pt-2">

                <button
                  type="submit"
                  disabled={updating}
                  className="flex-1 rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {updating ? 'Updating...' : 'Update Blog'}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={updating}
                  className="flex-1 rounded-lg bg-gray-200 py-3 font-semibold text-gray-700 hover:bg-gray-300"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>
        </div>

      )}

    </div>
  )
}

export default AdminPost
