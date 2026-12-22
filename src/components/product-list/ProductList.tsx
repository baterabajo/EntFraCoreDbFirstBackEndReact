import { useEffect, useState } from 'react'
import type { GetProductResponse } from '../../interfaces/product';
import { productService } from '../../services/producService';
import ProductListView from './ProductListView';

//componentes simpre con mayusculas las fuciones con minuscula
const ProductList = () => {

  // Estados
  const [products, setProducts] = useState<GetProductResponse[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [filter, setFilter] = useState('');

  // Consultar Products
  const loadProducts = async () => {
    try {
      const data = await productService.getProduct();
      setProducts(data);
      // console.log(data);
    } catch (error) {
      console.error('Error fetching Products:', error);
      setProducts([]);
    }
  };

  // Carga inicial

  useEffect(() => {
    loadProducts();
  }, []);


  const openCreateModal = () => {
    setEditingId(null);
    setProductName('');
    setShowModal(true);
  }


  // Abrir modal de edición
  const openEditModal = async (id: number) => {
    try {
      const product = await productService.getById(id);
      setEditingId(id);
      setProductName(product.name);
      setProductPrice(String(product.price));
      setShowModal(true);

    } catch (error) {
      console.error('Error fetching Products:', error);
      setProducts([]);
    }
  }

  // Crear Product
  const createProduct = async () => {
    if (!productName.trim()) {
      alert('Enter Product name');
      return;
    }

    try {
      await productService.createProduct({
        name: productName,
        price: Number(productPrice)
      });

      setProductName('');
      setShowModal(false);
      await loadProducts();

    }
    catch (error) {
      console.error('Error creating Product:', error);
    }
  };

  // Modificar Producte
  const updateProduct = async () => {
    if (!productName.trim() || Number(productPrice) <= 0 || editingId === null) {
      alert('Enter Product name and a valid price');
      return;
    }

    try {
      await productService.updateProduct({
        id: editingId,
        name: productName,
        price: Number(productPrice)
      });

      setProductName('');
      setEditingId(null);
      setShowModal(false);

      await loadProducts();

    }
    catch (error) {
      console.error('Error updating Product:', error);
    }

  }

  // Eliminar Producte
  const deleteProduct = async (id: number) => {
    if (!window.confirm('¿Deseas eliminar este Product')) {
      return;
    }
    try {
      await productService.deleteProduct(id);
      await loadProducts();
    }
    catch (error) {
      console.error('Error deleting Product:', error);
    }

  }

  // Buscar Productes
  const filteredProducts = products.filter((Product) =>
    Product.name.toLowerCase().includes(filter.toLowerCase())
  );

  // Diseño

  return (
    <div>
      < ProductListView
        productName={productName}
        setProductName={setProductName}
        productPrice={productPrice}
        setProductPrice={setProductPrice}
        editingId={editingId}
        createProduct={createProduct}
        updateProduct={updateProduct}
        deleteProduct={deleteProduct}
        showModal={showModal}
        openCreateModal={openCreateModal}
        setShowModal={setShowModal}
        openEditModal={openEditModal}
        filter={filter}
        setFilter={setFilter}
        filteredProducts={filteredProducts}
      />
    </div>
  )

}

export default ProductList


