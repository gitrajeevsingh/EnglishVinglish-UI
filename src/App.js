import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import components and pages
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './contexts/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import Loader from './components/Loader';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import IdiomDetailPage from './components/IdiomDetailPage';
import PrivaccyPolicy from './pages/PrivaccyPolicy';
import TermsOfServicePage from './pages/TermsOfServices';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import VocabularyPage from './pages/VocabularyPage';
import IdiomsPage from './pages/IdiomsPage';
import AdminDashboard from './pages/AdminDashboard';
import IdiomForm from './pages/IdiomForm';
import VocabularyForm from './pages/VocabularyForm';
import TestForm from './pages/TestForm';
import DailyChallenge from './components/DailyChallenge';
import Flashcards from './components/Flashcards';
import ThematicWordLists from './components/ThematicWordLists';
import ProfilePage from './pages/ProfilePage';
import DarkModeToggle from './components/DarkModeToggle';
import GrammarGuidePage from './pages/GrammarGuidePage';
import ConversationPracticePage from './pages/ConversationPracticePage';
import WritingLabPage from './pages/WritingLabPage';
import PronunciationPage from './pages/PronunciationPage';
import QuizzesAndGamesPage from './pages/QuizzesAndGamesPage';
import NotificationsPage from './pages/NotificationsPage';
import TryPage from './pages/try';

// Lazy load pages for better performance
const LazyHomePage = React.lazy(() => import('./pages/HomePage'));
const LazyLoginPage = React.lazy(() => import('./pages/LoginPage'));
const LazyRegisterPage = React.lazy(() => import('./pages/RegisterPage'));
const LazyVocabularyPage = React.lazy(() => import('./pages/VocabularyPage'));
const LazyIdiomsPage = React.lazy(() => import('./pages/IdiomsPage'));
const LazyAdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
const LazyIdiomForm = React.lazy(() => import('./pages/IdiomForm'));
const LazyVocabularyForm = React.lazy(() => import('./pages/VocabularyForm'));
const LazyTestForm = React.lazy(() => import('./pages/TestForm'));
const LazyDailyChallenge = React.lazy(() => import('./components/DailyChallenge'));
const LazyFlashcards = React.lazy(() => import('./components/Flashcards'));
const LazyThematicWordLists = React.lazy(() => import('./components/ThematicWordLists'));
const LazyProfilePage = React.lazy(() => import('./pages/ProfilePage'));
const LazyGrammarGuidePage = React.lazy(() => import('./pages/GrammarGuidePage'));
const LazyConversationPracticePage = React.lazy(() => import('./pages/ConversationPracticePage'));
const LazyWritingLabPage = React.lazy(() => import('./pages/WritingLabPage'));
const LazyPronunciationPage = React.lazy(() => import('./pages/PronunciationPage'));
const LazyQuizzesAndGamesPage = React.lazy(() => import('./pages/QuizzesAndGamesPage'));
const LazyNotificationsPage = React.lazy(() => import('./pages/NotificationsPage'));
const LazyTryPage = React.lazy(() => import('./pages/try'));


function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AuthProvider>
          <BrowserRouter>
            <div className="flex flex-col min-h-screen 
              bg-neutral-50 dark:bg-dark-background 
              text-neutral-900 dark:text-dark-text 
              transition-colors duration-300 ease-in-out">
              <Navigation />
              <main className="flex-grow">
                <Suspense fallback={<Loader />}>
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<LazyHomePage />} />
                    <Route path="/login" element={<LazyLoginPage />} />
                    <Route path="/register" element={<LazyRegisterPage />} />
                    <Route path="/privacy-policy" element={<PrivaccyPolicy />} />
                    <Route path="/terms" element={<TermsOfServicePage />} />
                    <Route path="/grammar-guide" element={<LazyGrammarGuidePage />} />
                    <Route path="/conversation-practice" element={<LazyConversationPracticePage />} />
                    <Route path="/writing-lab" element={<LazyWritingLabPage />} />
                    <Route path="/pronunciation" element={<LazyPronunciationPage />} />
                    <Route path="/quizzes-and-games" element={<LazyQuizzesAndGamesPage />} />
                    <Route path="/try" element={<LazyTryPage />} />  

                    {/* Learning Feature Routes */}
                    <Route path="/daily-challenge" element={<LazyDailyChallenge />} />
                    <Route path="/flashcards" element={<LazyFlashcards />} />
                    <Route path="/thematic-words" element={<LazyThematicWordLists />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/contact-us" element={<ContactUs />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/grammar-guide" element={<LazyGrammarGuidePage />} />
                    <Route path="/conversation-practice" element={<LazyConversationPracticePage />} />
                    <Route path="/writing-lab" element={<LazyWritingLabPage />} />
                    <Route path="/pronunciation" element={<LazyPronunciationPage />} />
                    <Route path="/quizzes-and-games" element={<LazyQuizzesAndGamesPage />} />
                    {/* Protected Routes */}
                    <Route
                      path="/vocabulary"
                      element={
                        <PrivateRoute>
                          <LazyVocabularyPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/idioms"
                      element={
                        <PrivateRoute>
                          <LazyIdiomsPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/idioms/:idiomId"
                      element={
                        <PrivateRoute>
                          <IdiomDetailPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/profile"
                      element={
                        <PrivateRoute>
                          <LazyProfilePage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/notifications"
                      element={
                        <PrivateRoute>
                          <LazyNotificationsPage />
                        </PrivateRoute>
                      }
                    />

                    {/* Admin Routes */}
                    <Route
                      path="/admin"
                      element={
                        <PrivateRoute adminOnly={true}>
                          <LazyAdminDashboard />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/admin/idioms"
                      element={
                        <PrivateRoute adminOnly={true}>
                          <LazyIdiomForm />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/admin/vocabulary"
                      element={
                        <PrivateRoute adminOnly={true}>
                          <LazyVocabularyForm />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/admin/tests"
                      element={
                        <PrivateRoute adminOnly={true}>
                          <LazyTestForm />
                        </PrivateRoute>
                      }
                    />

                    {/* Redirect to home for any unknown routes */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />

              {/* Toast Notification Container */}
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
              />
              <DarkModeToggle />
            </div>
          </BrowserRouter>
        </AuthProvider>
      </Provider>
    </ErrorBoundary>

  );
}

export default App;