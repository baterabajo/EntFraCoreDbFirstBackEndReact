
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import ClientList from "./components/client-list/ClientList";
import ProductList from './components/product-list/ProductList';
import MyToolBar from './components/my-tool-bar/my-tool-bar';
import InvoiceList from './components/invoice-list/InvoiceList';
import Login from './components/login/Login';
import ProtectedRoute from './components/protected-route/ProtectedRoute';

function Home() {
  return (
    <div>
      <h1>ReactInvoce</h1>
      <p>Sistema de facturación</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<>
            <MyToolBar />
            <Home />
          </>} path="/" />

          <Route element={<>
            <MyToolBar />
            <ClientList />
          </>} path="/clients" />

          <Route element={<>
            <MyToolBar />
            <ProductList />
          </>} path="/products" />

          <Route element={<>
            <MyToolBar />
            <InvoiceList />
          </>} path="/invoices" />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
