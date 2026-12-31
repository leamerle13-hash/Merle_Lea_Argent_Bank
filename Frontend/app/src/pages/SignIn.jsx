import { Link } from 'react-router-dom';
import { login, getProfile } from '../services/auth'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../redux/features/userSlice';
import { useNavigate } from 'react-router-dom';

const SignIn = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const dispatch = useDispatch()

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        try {
            const token = await login(email, password)
            const profile = await getProfile(token)
            dispatch(setCredentials({
                token: token,
                user: profile
            }))
            navigate('/user')
            console.log(profile);
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <main className="main bg-dark">
            <section className="sign-in-content">
                <i className="fa fa-user-circle sign-in-icon"></i>
                <h1>Sign In</h1>
                <form onSubmit={handleSubmit}>
                    <div className="input-wrapper">
                        <label htmlFor="username">Username</label>
                        <input 
                            type="email" 
                            id="username"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} 
                        />
                    </div>
                    <div className="input-wrapper">
                        <label htmlFor="password">Password</label>
                        <input 
                            type="password" 
                            id="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="input-remember">
                        <input type="checkbox" id="remember-me" />
                        <label htmlFor="remember-me">Remember me</label>
                    </div>
                    <button type='submit' className="sign-in-button">
                        Sign In
                    </button>
                    {error && <p>{error}</p>}
                </form>
            </section>
        </main>
    )
}

export default SignIn