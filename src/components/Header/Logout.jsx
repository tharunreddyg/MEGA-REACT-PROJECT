import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { logout } from '../../store/authslice.js'
import auth from '../../appwrite/auth.js'

function Logout() {
  const dispatch = useDispatch()
  const [error, setError] = useState('')

  const handleLogout = async () => {
    try {
      await auth.logout()
      dispatch(logout())
      setError('')
    } catch {
      setError('Unable to log out. Please try again.')
    }
  }

  return (
    <>
      <button onClick={handleLogout}>Logout</button>
      {error && <span role="alert">{error}</span>}
    </>
  )
}
export default Logout