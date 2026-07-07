import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ReposPage from './pages/repos/page'
import Home from './pages/page'
import RepoDetail from './pages/repos/[id]/page'
import { store } from './store'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/repos" element={<ReposPage />} />
            <Route path="/repos/:id" element={<RepoDetail />} />
          </Routes>
        </div>
      </BrowserRouter>
    </Provider>
  </StrictMode>
)
