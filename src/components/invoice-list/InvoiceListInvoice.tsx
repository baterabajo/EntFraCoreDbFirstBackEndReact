import type { GetInvoiceResponse } from "../../interfaces/invoice";
import InvoiceListDetails from "./InvoiceListDetails"

interface InvoiceListInvoiceProps {
  invoiceList: GetInvoiceResponse[];
  deleteInvoice: (id: number) => void;
  openEditModal: (id: number) => void;

}

const InvoiceListInvoice = (
  {
    invoiceList,
    deleteInvoice,
    openEditModal,

  }: InvoiceListInvoiceProps) => {
  return (
    <div>InvoiceListInvoice

      {/* tabla invoice */}

      <table className="Invoice-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Date</th>
            <th>Client</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>

          {
            invoiceList.map((inv) => (

              <tr key={inv.id}>
                <td>{inv.id}</td>
                <td>{inv.date}</td>
                <td>{inv.nameClient}</td>

                <td>
                  {
                    inv.products.map((product) => (
                      <InvoiceListDetails
                        key={product.idProduct}
                        product={product} />
                    ))}

                </td>
                <td>{inv.total}</td>

                <td className="actions">

                  <button onClick={() => openEditModal(inv.id)}
                  >
                    Edit
                  </button>

                  <button onClick={() => deleteInvoice(inv.id)}
                  >
                    Delete
                  </button>

                </td>
              </tr>
            ))}

        </tbody>
      </table>
    </div>
  )
}

export default InvoiceListInvoice

