import { useState, useEffect } from 'react'
import MainLayout from './layouts/MainLayout'
import AppRoutes from './routes/AppRoutes'
import Loader from './components/common/Loader'
import { getMe } from './services/authApi'

function App() {
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)

  const fetchUser = async () => {
    try {
      const response = await getMe();
      setUser(response.data.user)
    }
    catch (error) {
      setUser(null)
    }
    finally {
      setCheckingAuth(false)
    }
  }

  useEffect(() => {
    fetchUser();
  }, [])

  if (checkingAuth) return <Loader />

  return (
    <MainLayout user={user} setUser={setUser}>
      <AppRoutes user={user} setUser={setUser} />
    </MainLayout>
  )
}

export default App
