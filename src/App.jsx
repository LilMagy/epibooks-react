import { Container } from 'react-bootstrap'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Welcome from './components/Welcome'
import AllTheBooks from './components/AllTheBooks'

const App = () => (
  <>
    <MyNav />
    <Container as="main">
      <Welcome />
      <AllTheBooks />
    </Container>
    <MyFooter />
  </>
)

export default App
