import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import SignIn from './pages/SignIn'
import User from './pages/User'
import Header from './components/Header'
import Footer from './components/Footer'

const App = () => {
    return (
        <>
            <Header />
            <Routes>
                <Route path='/' element={<Home />}></Route>
                <Route path='/sign-in' element={<SignIn />}></Route>
                <Route path='/user' element={<User />}></Route>
            </Routes>
            <Footer />
        </>

    )
}

export default App
