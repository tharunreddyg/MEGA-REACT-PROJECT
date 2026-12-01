
import { Container, Logo, LogoutBtn } from '../index.js'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)

  const navItems = [
    { name: 'Home', slug: '/', active: true },
    { name: 'Login', slug: '/login', active: !authStatus },
    { name: 'Signup', slug: '/signup', active: !authStatus },
    { name: 'All Posts', slug: '/all-posts', active: authStatus },
    { name: 'Add Post', slug: '/add-post', active: authStatus },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200">
      <Container>
        <nav className="flex items-center justify-between gap-4 py-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <Logo width="100px" />
          </Link>

          <ul className="flex items-center flex-wrap justify-end gap-1 sm:gap-3">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <Link
                    to={item.slug}
                    className={`inline-block px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold transition-all
                    ${
                      item.name === 'Add Post'
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                        : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ) : null
            )}

            {authStatus && (
              <li className="ml-1">
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
