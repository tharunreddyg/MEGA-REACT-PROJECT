import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import authservice from './appwrite/auth.js';
import { login, logout } from './store/authslice.js';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';


function App() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    authservice
      .getCurrentUser()
      .then((user) => {
        if (user) {
          dispatch(login({ userData: user }));
        } else {
          dispatch(logout());
        }
      })
      .catch((error) => {
        dispatch(logout());
        if (error?.code !== 401) {
          setAuthError('Unable to verify your session. Please refresh and try again.');
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch]);

  return (
    <>
      <Header />
      {loading ? <p>Loading...</p> : null}
      {authError ? <p role="alert">{authError}</p> : null}
      {!loading ? <Outlet /> : null}
      <Footer />
    </>
  );
}

export default App;
