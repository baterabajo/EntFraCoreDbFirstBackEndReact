import type { DetailInvoiceResponse } from '../../interfaces/invoice';

interface InvoiceListDetailsProps {
  product: DetailInvoiceResponse;
}

const InvoiceListDetails = ({ product }: InvoiceListDetailsProps) => {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{product.nameProduct}</td>
            <td>{product.quantity}</td>
            <td>{product.price}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceListDetails;