import { BrowserRouter, Route, Routes } from 'react-router-dom'

import './css/App.css'
import BiblioLayout from './BiblioLayout'
import Home from './components/Home'
import AuthorsList from './components/AuthorsList'
import NewAuthor from './components/NewAuthor'
import SearchAuthors from './components/SearchAuthors'   // ← AJOUT

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/biblio' element={<BiblioLayout />}>
          <Route index element={<Home />} />
          <Route path='authors' element={<AuthorsList />} />
          <Route path='new-author' element={<NewAuthor />} />
          <Route path='search' element={<SearchAuthors />} />   {/* ← AJOUT */}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App