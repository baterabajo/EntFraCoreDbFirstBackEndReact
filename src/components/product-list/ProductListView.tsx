import type { GetProductResponse } from "../../interfaces/product";
import './ProductList.css';

interface ClientListViewProps {
  productName: string;
  setProductName: (value: string) => void;

  productPrice: string;
  setProductPrice: (value: string) => void;

  editingId: number | null;

  createProduct: () => void;
  updateProduct: () => void;
  deleteProduct: (id: number) => void;

  showModal: boolean;
  openCreateModal: () => void;
  setShowModal: (value: boolean) => void;
  openEditModal: (id: number) => void;

  filter: string;
  setFilter: (value: string) => void;
  filteredProducts: GetProductResponse[];
}

const ProductListView = (
  {
    productName,
    setProductName,
    productPrice,
    setProductPrice,

    editingId,
    createProduct,
    updateProduct,
    deleteProduct,

    showModal,
    openCreateModal,
    setShowModal,
    openEditModal,

    filter,
    setFilter,
    filteredProducts

  }: ClientListViewProps) => {
  return (
    <div>

      {/* Encabezado */}

      <div className="container-header">
        <h2>Products List</h2>
        <button onClick={openCreateModal}>
          + New Product
        </button>
      </div>

      {/* Filtro */}
      <div className="filter-container">
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search Product..."
        />
      </div>

      {/* Modal para crear y modificar */}

      {showModal && (

        <div className="modal-overlay">
          <div className="modal-content">

            <h3>
              {editingId === null
                ? 'New Product'
                : 'Edit Product'}
            </h3>

            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Product name"
            />

            <input
              type="number"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
              placeholder="Product Price"
            />

            <div className="actions">
              <button
                onClick={editingId === null
                  ? createProduct
                  : updateProduct}
              >
                Save
              </button>

              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>

          </div>

        </div>

      )
      }


      <table className="Product-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>

          {filteredProducts.map((prod) => (

            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.name}</td>
              <td>{prod.price}</td>

              <td className="actions">

                <button
                  onClick={() => openEditModal(prod.id)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProduct(prod.id)}
                >
                  Delete
                </button>

              </td>
            </tr>
          ))}

        </tbody>
      </table>

    </div >
  )
}

export default ProductListView