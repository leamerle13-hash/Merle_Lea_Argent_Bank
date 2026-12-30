import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <nav className="main-nav">
            <Link to="/" className="main-nav-logo">
                <img
                    src="/img/argentBankLogo.png"
                    alt="Argent Bank"
                    className="main-nav-logo-image"
                />
            </Link>

            <Link to="/sign-in" className="main-nav-item">
                Sign In
            </Link>
        </nav>
    )
}

export default Header