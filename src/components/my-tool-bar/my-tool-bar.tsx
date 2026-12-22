
import { NavLink } from 'react-router-dom';
import './my-tool-bar.css';

const MyToolBar = () => {

    return (
        <header className="toolbar">

            <h2>EntFra React</h2>

            <nav>
                <NavLink to="/clients">Clientes</NavLink>
                <NavLink to="/products">Productos</NavLink>
                <NavLink to="/invoices">Invoices</NavLink>
            </nav>

            <button>
                Logout
            </button>

        </header>
    );
};

export default MyToolBar;
