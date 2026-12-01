
import { useState, useEffect } from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/databases.js"

function AllPosts() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    appwriteService.getPosts([]).then((posts) => {
      if (posts) setPosts(posts.documents)
    }).catch((error) => {
      console.error("Unable to fetch posts:", error)
    })
  }, [])

  return (
    <main className="page-shell">
      <Container>
        <div className="mb-10">
          <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest">
            Discover
          </span>
          <h1 className="page-heading mt-2">
            Explore all stories
          </h1>
          <p className="page-subtitle max-w-2xl">
            Browse ideas, knowledge and stories shared by writers in our community.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div key={post.$id} className="blog-card h-full">
                <PostCard {...post} />
              </div>
            ))}
          </div>
        ) : (
          <div className="form-panel text-center py-16 px-6">
            <div className="text-5xl mb-4">📝</div>
            <h2 className="text-2xl font-bold text-gray-800">
              No posts available
            </h2>
            <p className="text-gray-500 mt-3">
              Check back later for new stories.
            </p>
          </div>
        )}
      </Container>
    </main>
  )
}

export default AllPosts
