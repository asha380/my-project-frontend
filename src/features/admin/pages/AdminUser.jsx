
import React, { useEffect, useState } from 'react'
import { userService } from '../adminServices/adminServices'
import { toast } from 'react-toastify'

function AdminUser() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  // GET ALL USERS
  const getUsers = async () => {
    try {
      setLoading(true)

      const response = await userService.getUser()

      console.log(response)

      setUsers(response.users || response.data || response)

    } catch (error) {
      console.log(error)
      toast.error('Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className="min-h-screen">

      {/* HEADER */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Users
          </h1>

          <p className="mt-1 text-gray-500">
            View all registered users.
          </p>
        </div>

        <div className="rounded-lg bg-blue-100 px-5 py-3">
          <p className="text-sm text-blue-600">
            Total Users
          </p>

          <h2 className="text-2xl font-bold text-blue-800">
            {users.length}
          </h2>
        </div>

      </div>

      {/* USER TABLE */}
      <div className="overflow-hidden rounded-xl bg-white shadow-md">

        {loading ? (

          <div className="p-10 text-center text-gray-500">
            Loading users...
          </div>

        ) : users.length === 0 ? (

          <div className="p-10 text-center text-gray-500">
            No users found.
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-gray-100 text-gray-700">

                <tr>
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                </tr>

              </thead>

              <tbody className="divide-y divide-gray-200">

                {users.map((user, index) => (

                  <tr
                    key={user._id || user.id || index}
                    className="transition hover:bg-gray-50"
                  >

                    <td className="px-6 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {user.name || user.username || 'N/A'}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {user.email || 'N/A'}
                    </td>

                    <td className="px-6 py-4">

                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        user.role === 'admin'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {user.role || 'User'}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  )
}

export default AdminUser
