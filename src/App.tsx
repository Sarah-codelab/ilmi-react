import { lazy, Suspense } from 'react'
import { CreateAccountScreen } from './screens/create-account/CreateAccountScreen'

// The component preview (feature 001) stays available at /?preview for developers.
// It is loaded only when requested, so it is not part of the main bundle. Not a router.
const PreviewPage = lazy(() => import('./preview/PreviewPage').then((m) => ({ default: m.PreviewPage })))

function App() {
  const showPreview = new URLSearchParams(window.location.search).has('preview')

  if (showPreview) {
    return (
      <Suspense fallback={null}>
        <PreviewPage />
      </Suspense>
    )
  }

  return <CreateAccountScreen />
}

export default App
