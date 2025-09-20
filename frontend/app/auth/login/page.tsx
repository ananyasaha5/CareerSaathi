import React from 'react';
import './Login.css';


function Login() {
    return (
        <div className="login-root">
            {/* Left: Login box */}
            <div className="login-form-section">
                <div className="login-form-content">
                    <h1>
                        Log in or Sign Up <br />
                        <span className="brand-name">to Career Saathi</span>
                    </h1>
                    <form className="login-form-fields">
                        <label>
                            Username/Email
                            <input type="text" name="email" autoComplete="username" />
                        </label>
                        <label>
                            Password
                            <input type="password" name="password" autoComplete="current-password" />
                        </label>
                        <button type="submit" className="login-btn">Log In</button>
                    </form>
                    <div className="divider">
                        <span>or</span>
                    </div>
                    <button className="google-btn">
                        <img
                            src="/gg.png"
                            alt="Google"
                            className="google-icon"
                        />
                        Sign in with Google
                    </button>
                </div>
            </div>

            {/* Right: Illustration */}
            <div className="login-art-section">
                <img
                    src="/f0ca5b1d6307d4553a61b13abd64aaf48e593111.png"
                    alt="Person working at computer illustration"
                    className="login-illustration"
                />
            </div>
        </div>
    );
}

export default Login;