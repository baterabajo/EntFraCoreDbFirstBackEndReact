
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ClientList from "./components/client-list/ClientList";

function Home() {
  return (
    <div>
      <h1>ReactInvoce</h1>
      <p>Sistema de facturación</p>
    </div>
  );
}

function Login() {
  return <h1>Iniciar sesión</h1>;
}

function Clients() {
  return <ClientList />;
}

function Products() {
  return <h1>Gestión de productos</h1>;
}

function Invoices() {
  return <h1>Gestión de facturas</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/products" element={<Products />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
