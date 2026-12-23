import { createElement } from 'react'

// A page component whose code is downloaded only when it is needed, and that can be loaded
// *before* rendering. React.lazy cannot do the second part, and it matters here: the build
// renders every page to HTML (renderToString cannot wait for a lazy chunk), and the browser
// must have the current page's chunk before it attaches to that HTML, otherwise React would
// throw the prerendered page away. See preloadRoute() in App.jsx.
export function loadable(factory) {
  let Component = null
  let promise = null
  const load = () =>
    (promise ||= factory().then(
      (m) => {
        Component = m.default ?? m
      },
      (error) => {
        promise = null // so a failed download can be tried again
        throw error
      },
    ))
  function Loadable(props) {
    if (!Component) throw load() // caught by the <Suspense> around the routes
    return createElement(Component, props)
  }
  Loadable.load = load
  return Loadable
}
