
import type { GetInvoiceResponse } from "../../interfaces/invoice";
import InvoiceAddEdit from "../invoice-add-edit/InvoiceAddEdit";
import { useEffect, useState } from "react"
import { invoiceService } from "../../services/invoiceService";
import InvoiceListInvoice from "./InvoiceListInvoice";
import type { GetProductResponse } from "../../interfaces/product";
import type { GetClientResponse } from "../../interfaces/client";
import { productService } from "../../services/producService";
import { clientService } from "../../services/clientService";


const InvoiceList = () => {
  const [invoiceList, setInvoiceList] = useState<GetInvoiceResponse[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  // Listas
  const [clients, setClients] = useState<GetClientResponse[]>([]);
  const [products, setProducts] = useState<GetProductResponse[]>([]);

  const [invoiceIdList, setInvoiceIdList] = useState<GetInvoiceResponse | null>(null);


  const [filter, setFilter] = useState('');

  //cargar facturas
  const loadInvoices = async () => {
    try {
      const data = await invoiceService.getInvoice();
      setInvoiceList(data);
      // console.log(data);
    }
    catch (error) {
      console.error('Error fetching Invoices:', error);
    }
  }

  // Cargar clientes
  const loadClients = async () => {
    try {
      const data = await clientService.getClients();
      setClients(data);
      // console.log(data);
    }
    catch (error) {
      console.error('Error fetching Clients:', error);
    }
  }

  // Cargar productos
  const loadProducts = async () => {
    try {
      const data = await productService.getProduct();
      setProducts(data);
      // console.log(data);
    }
    catch (error) {
      console.error('Error fetching Products:', error);
    }
  }

  // Carga inicial
  useEffect(() => {
    loadInvoices();
    loadClients();
    loadProducts();
  }, []);


  const deleteInvoice = async (id: number) => {

    if (!window.confirm('Are you sure you want to delete this Invoice?')) {
      return;
    }

    try {
      await invoiceService.deleteInvoice(id);
      await loadInvoices();
      console.log(`Invoice with ID ${id} deleted successfully.`);
    }
    catch (error) {
      console.error(`Error deleting Invoice with ID ${id}:`, error);
    }
  }

  const openCreateModal = () => {
    setEditingId(null);
    setShowModal(true);
  }

  // Abrir modal de edición
  const openEditModal = async (id: number) => {
    try {
      const invoicebyId = await invoiceService.getById(id);
      setInvoiceIdList(invoicebyId);
      //console.log(invoicebyId);
      setEditingId(id);
      setShowModal(true);

    } catch (error) {
      console.error('Error fetching Invoices:', error);
      setInvoiceList([]);
    }
  }

  const filteredInvoices = invoiceList.filter((invoice) =>
    invoice.nameClient.toLowerCase().includes(filter.toLowerCase()) ||
    invoice.id.toString().includes(filter)
  );


  return (
    <div>
      <div className="container">
        <div className="container-header">
          <h2>Invoices List</h2>

          {/* Encabezado */}

          <div className="container-header">
            <button onClick={openCreateModal}>
              + New Invoice
            </button>
          </div>

          {/* Filtro */}
          <div className="filter-container">
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search Invoice..."
            />
          </div>
        </div>
      </div>

      {/* Modal  */}
      {showModal && (
        <InvoiceAddEdit
          editingId={editingId}
          clients={clients}
          products={products}
          loadInvoices={loadInvoices}
          invoiceIdList={invoiceIdList}
          closeModal={() => setShowModal(false)}
        />
      )}
      <InvoiceListInvoice
        invoiceList={filteredInvoices}
        deleteInvoice={deleteInvoice}
        openEditModal={openEditModal}
      />

    </div >
  )
}

export default InvoiceList

