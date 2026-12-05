import { Route, Routes } from 'react-router-dom'

import MainLayout from './ui/layouts/MainLayout'

import HomeScreen from './ui/screens/HomeScreen'
import SectionScreen from './ui/screens/SectionScreen'
import NotFoundScreen from './ui/screens/NotFoundScreen'
import DevelopmentScreen from './ui/screens/DevelopmentScreen'
import CardPreviewScreen from './ui/screens/CardPreviewScreen'
import LibraryScreen from './ui/screens/LibraryScreen'

import {
  ROUTES,
  sectionItems,
} from './ui/navigation/navigation'

function App() {
  return (
    <Routes>

      {/* Páginas que utilizam o layout principal */}
      <Route element={<MainLayout />}>

        <Route
          index
          element={<HomeScreen />}
        />

      {sectionItems
        .filter((item) => item.path !== ROUTES.LIBRARY)
        .map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={<SectionScreen item={item} />}
          />
        ))}

      <Route
        path={ROUTES.LIBRARY}
        element={<LibraryScreen />}
      />

        <Route
          path="*"
          element={<NotFoundScreen />}
        />

      </Route>

      {/* Rotas exclusivas de desenvolvimento */}
      {import.meta.env.DEV && (
            <>
        <Route
          path={ROUTES.DEVELOPMENT}
          element={<DevelopmentScreen />}
        />

        <Route
        path={ROUTES.CARD_PREVIEW}
        element={<CardPreviewScreen />}
      />
        </>

      )}

    </Routes>
  )
}

export default App
