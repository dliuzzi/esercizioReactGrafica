import './App.css'
import Navbar from './components/layout/Navbar'
import AppRouter from './AppRouter'
import { UserProvider } from './components/contexts/UserContext'
import { ThemeProvider } from './components/contexts/ThemeContext'

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <Navbar></Navbar>
        <AppRouter></AppRouter>
      </ThemeProvider>
    </UserProvider>
  )
}

export default App
