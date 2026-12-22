import { useEffect, useMemo, useState } from 'react';
import type { GetClientResponse } from '../../interfaces/client';
import type { GetProductResponse } from '../../interfaces/product';
import './InvoiceAddEdit.css';
import type { DetailInvoiceResponse, GetInvoiceResponse } from '../../interfaces/invoice';
import { invoiceService } from '../../services/invoiceService';

interface InvoiceAddEditProps {
  editingId: number | null;
  closeModal: () => void;
  clients: GetClientResponse[];
  products: GetProductResponse[];
  loadInvoices: () => Promise<void>;
  invoiceIdList: GetInvoiceResponse | null;
}

const InvoiceAddEdit = ({
  editingId,
  closeModal,
  clients,
  products,
  loadInvoices,
  invoiceIdList,
}: InvoiceAddEditProps) => {

  const [selectedClient, setSelectedClient] = useState<number>(0);
  const [selectedProduct, setSelectedProduct] = useState<number>(0);
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);

  //const [productPrice, setProductPrice] = useState('0');
  const [detailInvoice, setdetailInvoice] = useState<DetailInvoiceResponse[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedPrice, setSelectedPrice] = useState<number>(0);

  // Cargar datos de la factura para editar
  useEffect(() => {

    if (editingId !== null && invoiceIdList !== null) {

      setInvoiceDate(invoiceIdList.date ?? '');

      // Buscar el ID del cliente usando su nombre
      const client = clients.find((c) => c.name === invoiceIdList.nameClient);

      setSelectedClient(client?.id ?? 0);

      // Cargar los productos de la factura
      setdetailInvoice(invoiceIdList.products);

    }

  }, [editingId, invoiceIdList, clients]);



  // Agregar producto
  const addProduct = async () => {

    try {
      // console.log('selectedClient=', selectedClient);x
      // console.log('selectedProduct=', selectedProduct);
      // console.log('productPrice=', productPrice);
      // if (detailInvoice.length <= 0) return window.alert('Selected Client');
      // if (selectedProduct <= 0) return window.alert('Selected Product');
      // if (Number(selectedPrice) <= 0) return window.alert('Invalid Product Price');

      const product = products.find((p) => p.id === Number(selectedProduct));

      // Comprobamos si existe
      if (!product) {
        return;
      }

      const detail: DetailInvoiceResponse = {
        idProduct: product?.id,
        nameProduct: product.name,
        quantity: quantity,
        price: product.price,
      };

      setdetailInvoice((items) => [...items, detail]);
      //  console.log('detailInvoice=', detailInvoice);

      setSelectedProduct(0);
      setQuantity(1);
      //  setdetailInvoice([]);
      setSelectedPrice(0)

    }
    catch (error) {
      console.error('Error creating Product:', error);
    }
  }

  const removeProduct = (index: number): void => {
    // console.log(index);
    setdetailInvoice((items) =>
      items.filter((_, i) => i !== index)
    );
  };


  const onProductSelected = (productId: number): void => {
    setSelectedProduct(productId);
    const product = products.find((p) => p.id === productId);
    setSelectedPrice(product?.price ?? 0);
    //console.log(selectedPrice);
  };

  //Calcular total
  const total = useMemo(() => {
    return detailInvoice.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }, [detailInvoice]);

  // Crear Invoice
  const createOrEditInvoice = async () => {
    try {
      // Validar cliente
      if (selectedClient <= 0) {
        return window.alert('Please select a client');
      }

      // Validar productos
      if (detailInvoice.length === 0) {
        return window.alert('Please add at least one product');
      }

      // console.log(editingId);

      if (editingId == null) {
        //if (editingId == 3000) {
        await invoiceService.createInvoice({
          date: invoiceDate,
          idClient: selectedClient,
          products: detailInvoice
        });
      }
      else {
        await invoiceService.editInvoice({
          date: invoiceDate,
          idClient: selectedClient,
          products: detailInvoice
        });
      }

      await loadInvoices(); // Recargar facturas

      // Cerrar modal
      closeModal();

    }
    catch (error) {
      console.error('Error creating Invoice:', error);
      window.alert('Error creating invoice');
    }
  };

  // useEffect( () => {
  // }, []);

  return (
    <div className="modal-overlay">

      <div className="modal-content">

        <div className="invoice-grid">

          {/* DATE */}
          <div className="fieldDate">
            <h2>{editingId === null ? 'Create Invoice' : 'Edit Invoice'}</h2>

            <label>Date</label>
            <input
              type="date"
              value={invoiceDate}
              readOnly
            />
          </div>

          {/* CLIENT */}
          <div className="fieldClients">
            <h4>Clients</h4>

            <label>Client</label>

            <select
              value={selectedClient}
              disabled={editingId !== null || detailInvoice.length > 0}
              onChange={(e) => setSelectedClient(Number(e.target.value))}
            >
              <option value={0}>Select Client</option>

              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          {/* PRODUCT SELECTION */}
          <div className="fieldProducts">
            <h4>Products</h4>

            <label>Product</label>

            <select
              value={selectedProduct}
              onChange={(e) => onProductSelected(Number(e.target.value))}
            >
              <option value={0}>Select Product</option>

              {products.map((prod) => (
                <option key={prod.id} value={prod.id}>
                  {prod.name}
                </option>
              ))}
            </select>
          </div>

          {/* PRODUCT PRICE */}
          <div className="fieldPrice">
            <h4>Price</h4>

            <label>Price</label>
            <input type="number" value={selectedPrice} readOnly />

            <h5>Quantity</h5>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>

          {/* ADD PRODUCT */}
          <div className="fieldButtonProduct">
            <button type="button" onClick={addProduct}>
              + Add Product
            </button>
          </div>

          {/* PRODUCT TABLE */}
          <div className="fieldTableTotal">
            <div className="table-container">
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>ID / Product</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {detailInvoice.map((invProd, index) => (
                    <tr key={`${invProd.idProduct}-${index}`}>
                      <td>{invProd.idProduct} - {invProd.nameProduct}</td>
                      <td>{invProd.quantity}</td>
                      <td>{invProd.price}</td>
                      <td>{invProd.quantity * invProd.price}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => removeProduct(index)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* TOTAL */}
          <div className="fieldTotal">
            <div className="total-container">
              <h3>TOTAL: ${total.toFixed(2)}</h3>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="fieldButtonSave">
            <div className="actions">
              <button type="button" onClick={closeModal}>
                Cancel
              </button>

              <button
                type="button"
                onClick={createOrEditInvoice}
                disabled={detailInvoice.length === 0}
              >
                {editingId === null ? 'Save Invoice' : 'Update Invoice'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );

};

export default InvoiceAddEdit;

