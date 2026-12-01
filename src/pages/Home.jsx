
import { useEffect, useState } from 'react'
import appwriteService from "../appwrite/databases.js"
import { Container, PostCard } from '../components'
import { Link } from 'react-router-dom'

function Home() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.documents)
      }
    }).catch((error) => {
      console.error("Unable to fetch posts:", error)
    })
  }, [])

  return (
    <main className="pb-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 border-b border-gray-100">
        <Container>
          <div className="py-20 md:py-28 text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 mb-6 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold">
              ✨ Your ideas deserve a space
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-gray-900">
              Stories, ideas &{' '}
              <span className="text-indigo-600">inspiration.</span>
            </h1>

            <p className="mt-6 text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Discover thoughts, explore stories and share your voice.
              A place where ideas become meaningful conversations.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/all-posts"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition"
              >
                Explore posts →
              </Link>

              <Link
                to="/add-post"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition"
              >
                Write a story ✍️
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Posts */}
      <section className="py-14">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-2">
                The blog
              </p>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Latest stories
              </h2>
              <p className="text-gray-500 mt-2">
                Explore the latest ideas from our community.
              </p>
            </div>

            <Link
              to="/all-posts"
              className="text-indigo-600 font-bold hover:text-indigo-800"
            >
              View all posts →
            </Link>
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <div
                  key={post.$id}
                  className="blog-card h-full"
                >
                  <PostCard {...post} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-6 bg-white border border-gray-200 rounded-3xl">
              <div className="text-5xl mb-5">📚</div>
              <h3 className="text-2xl font-bold text-gray-800">
                No stories yet
              </h3>
              <p className="text-gray-500 mt-3">
                Sign in and publish the first story to get started.
              </p>
            </div>
          )}
        </Container>
      </section>
    </main>
  )
}

export default Home
