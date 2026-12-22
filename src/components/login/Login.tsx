import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';


const Login = () => {

    const navigate = useNavigate();
    const [redirect, setRedirect] = useState(false);


    // Estados del formulario
    // Credenciales precargadas (solo para pruebas educativas)
    const [email, setEmail] = useState('admin@demo.com');
    const [password, setPassword] = useState('Admin123*');

    // Mostrar u ocultar contraseña
    const [hidePassword, setHidePassword] = useState(true);

    // Estado para mostrar errores
    const [emailTouched, setEmailTouched] = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);

    // Validaciones
    const emailInvalid =
        !email.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const passwordInvalid = !password.trim();

    // Iniciar sesión
    const login = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setEmailTouched(true);
        setPasswordTouched(true);

        if (emailInvalid || passwordInvalid) {
            return;
        }

        try {
            const response = await authService.login({
                email,
                password
            });

            // Guardar JWT
            sessionStorage.setItem('token', response.token);

            // Guardar nombre
            sessionStorage.setItem('name', response.name);

            // Ir a facturas
            setRedirect(true);

        } catch (error) {
            console.error('Error de login:', error);
            window.alert('Usuario o contraseña incorrectos');
        }
    };

    useEffect(() => {
        if (redirect) {
            navigate('/invoices');
        }
    }, [redirect, navigate]);


    return (
        <div className="login-container">

            <div className="login-card">

                <div className="login-header">
                    <h2>Invoice System</h2>
                    <p>Sign in to your account</p>
                </div>

                <div className="login-content">

                    <form onSubmit={login}>

                        {/* EMAIL */}
                        <div className="form-field">

                            <label>Email</label>

                            <div className="input-container">
                                <input
                                    type="email"
                                    value={email}
                                    placeholder="admin@demo.com"
                                    onChange={(e) => setEmail(e.target.value)}
                                    onBlur={() => setEmailTouched(true)}
                                />

                                <span className="input-icon">✉</span>
                            </div>

                            {emailTouched && !email.trim() && (
                                <small className="error-message">
                                    Email is required
                                </small>
                            )}

                            {emailTouched && email.trim() && emailInvalid && (
                                <small className="error-message">
                                    Invalid email address
                                </small>
                            )}

                        </div>

                        {/* PASSWORD */}
                        <div className="form-field">

                            <label>Password</label>

                            <div className="input-container">
                                <input
                                    type={hidePassword ? 'password' : 'text'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onBlur={() => setPasswordTouched(true)}
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setHidePassword(!hidePassword)}
                                >
                                    {hidePassword ? '◉' : '◎'}
                                </button>
                            </div>

                            {passwordTouched && passwordInvalid && (
                                <small className="error-message">
                                    Password is required
                                </small>
                            )}

                        </div>

                        {/* LOGIN BUTTON */}
                        <button
                            type="submit"
                            className="login-button"
                        >
                            Login
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
};


export default Login