
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  createComment,
  getBlogDetial,
  getComment
} from '../homeService/homeService'

function BlogDetial() {
  const params = useParams()

  const [blogDetial, setBlogDetial] = useState({})
  const [showComments, setShowComments] = useState(false)
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState([])
  const [commentLoading, setCommentLoading] = useState(true)
  const [posting, setPosting] = useState(false)
  const [error, setError] = useState('')

  // Get blog details
  const getBlogDetil = async () => {
    try {
      const response = await getBlogDetial(params.id)

      if (response.message === 'success') {
        setBlogDetial(response.post)
      }
    } catch (e) {
      console.log('Blog error:', e)
    }
  }

  // Get comments
  const getComments = async () => {
    try {
      const response = await getComment(params.id)
      console.log(response)

      if (response.message === 'success') {
        setComments(response.comments || [])
      }
    } catch (e) {
      console.log('Comment error:', e)
    } finally {
      setCommentLoading(false)
    }
  }

  useEffect(() => {
    setCommentLoading(true)
    getBlogDetil()
    getComments()
  }, [params.id])

  // Auto refresh comments every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      getComments()
    }, 5000)

    return () => clearInterval(interval)
  }, [params.id])

  // Add comment
  const handleComment = async (e) => {
    e.preventDefault()

    if (!comment.trim() || posting) return

    setPosting(true)
    setError('')

    try {
      const response = await createComment(params.id, comment.trim())

      if (response.message === 'success') {
        setComment('')

        // Immediately refresh comments
        await getComments()

        // Update comment count
        setBlogDetial(prev => ({
          ...prev,
          commentCount: (prev.commentCount || 0) + 1
        }))
      } else {
        setError(response.message || 'Unable to post comment')
      }
    } catch (e) {
      console.log('Comment error:', e)
      setError('Something went wrong. Please try again.')
    } finally {
      setPosting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-5xl mx-auto px-5 py-10 md:py-16">

        {/* Blog Header */}
        <div className="mb-8">

          <p className="text-sm text-gray-500 mb-4">
            {blogDetial.createdAt &&
              new Date(blogDetial.createdAt).toDateString()}
          </p>

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
            {blogDetial.title}
          </h1>

          <div className="flex items-center gap-5 text-sm text-gray-500">
            <span>
              ❤️ {blogDetial.likeCount || 0} Likes
            </span>

            <button onClick={() => setShowComments(!showComments)}>
              💬 {blogDetial.commentCount || 0} Comments
            </button>
          </div>
        </div>

        {/* Blog Image */}
        <div className="w-full mb-10">
          <img
            src={blogDetial.image}
            alt={blogDetial.title || 'Blog'}
            className="w-full max-h-[550px] object-cover rounded-xl"
          />
        </div>

        {/* Blog Description */}
        <article className="max-w-4xl">
          <p className="text-gray-700 text-lg leading-9 whitespace-pre-line">
            {blogDetial.description}
          </p>
        </article>

        {/* Interaction */}
        <div className="border-y border-gray-200 py-5 mt-12 flex gap-8">
          <span>❤️ {blogDetial.likeCount || 0} Likes</span>

          <button
            onClick={() => setShowComments(!showComments)}
            className="text-blue-600"
          >
            💬 {showComments ? 'Hide Comments' : 'View Comments'}
          </button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-10 max-w-3xl">

            <div className="flex justify-between items-center mb-7">
              <h2 className="text-2xl font-bold text-gray-900">
                Discussion
                <span className="text-gray-400 text-lg ml-2">
                  ({comments.length})
                </span>
              </h2>

              <span className="text-xs text-green-600">
                ● Live updates
              </span>
            </div>

            {/* Add Comment */}
            <form
              onSubmit={handleComment}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm mb-8"
            >
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts..."
                rows="4"
                className="w-full resize-none outline-none text-gray-700 placeholder-gray-400"
              />

              {error && (
                <p className="text-red-500 text-sm mt-2">
                  {error}
                </p>
              )}

              <div className="flex justify-between items-center mt-4 border-t pt-4">
                <span className="text-xs text-gray-400">
                  Be respectful and kind.
                </span>

                <button
                  type="submit"
                  disabled={!comment.trim() || posting}
                  className="bg-gray-900 text-white px-6 py-2.5 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {posting ? 'Posting...' : 'Post Comment'}
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-5">

              {commentLoading ? (
                <div className="text-center py-10 text-gray-500">
                  Loading comments...
                </div>
              ) : comments.length === 0 ? (
                <div className="bg-white rounded-xl p-10 text-center border">
                  <div className="text-4xl mb-3">💬</div>
                  <h3 className="font-semibold text-gray-800">
                    No comments yet
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    Be the first to share your thoughts!
                  </p>
                </div>
              ) : (
                comments.map((val, index) => (
                  <div
                    key={val._id || index}
                    className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
                  >
                    <div className="flex items-start gap-3">

                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold uppercase">
                        {(val.userId?.name || val.userId.name ).charAt(0)}
                      </div>

                      <div className="flex-1">

                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-semibold text-gray-900">
                            {val.userId?.name || val.userId.name || 'Anonymous'}
                          </h4>

                          <span className="text-xs text-gray-400">
                            {val.createdAt &&
                              new Date(val.createdAt).toLocaleString()}
                          </span>
                        </div>

                        <p className="text-gray-700 mt-3 leading-7 whitespace-pre-line break-words">
                          {val.comment}
                        </p>

                      </div>
                    </div>
                  </div>
                ))
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default BlogDetial
