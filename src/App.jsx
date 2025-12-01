import { BrowserRouter as Router } from 'react-router-dom'

import Home from './pages/Home'
import GlobalStyles from './styles/GlobalStyles'

function App() {
  return (
    <Router>
      <GlobalStyles />
      <Home />
    </Router>
  )
}

export default App
