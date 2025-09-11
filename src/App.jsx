import { BrowserRouter, Route, Routes } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import Dashboard from "./pages/Dashboard"
import AuthProvider from "./contexts/authContext"
import { Toaster } from "sonner"
import ProtectedRoute from "./components/ProtectedRoute"
import AddDeck from "./pages/AddDeck"
import MyDecks from "./pages/MyDecks"
import SingleDeck from "./pages/SingleDeck"
import Header from "./components/common/Header"
import BottomNav from "./components/common/BottomNav"
import DeckProvider from "./contexts/DeckContext"
import QuizMode from "./pages/QuizMode"
import StudyMode from "./pages/StudyMode"

const App = () => {
  return (
    <>

      <BrowserRouter>
        <AuthProvider>
          <DeckProvider>
            <Toaster closeButton position="top-right" richColors />
            <Header />
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/add-deck" element={<AddDeck />} />
                <Route path="/decks" element={<MyDecks />} />
                <Route path="/decks/:id" element={<SingleDeck />} />
                <Route path="/decks/:id/quiz" element={<QuizMode />} />
                <Route path="/decks/:id/study" element={<StudyMode />} />
              </Route>
            </Routes>
            <BottomNav />
          </DeckProvider>
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App