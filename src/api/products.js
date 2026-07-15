import { apiClient } from './client';

const mapToKampusProduct = (product) => {
  const isNew = product.id % 4 === 0;
  const conditionLabel = isNew ? 'Baru' : 'Bekas';
  const descPrefix = isNew ? '(Barang baru masih segel)' : '(Barang pre-loved pemakaian wajar mahasiswa)';

  return {
    ...product,
    condition: conditionLabel,
    title: `[${conditionLabel}] ${product.title}`,
    description: `${descPrefix} ${product.description}`,
  };
};

export async function fetchProducts({ limit = 100 } = {}) {
  const data = await apiClient.get(`/products?limit=${limit}`);
  if (data && data.products) {
    const filteredProducts = data.products.filter(p => p.category !== 'groceries');
    return {
      ...data,
      products: filteredProducts.map(mapToKampusProduct),
    };
  }
  return data;
}

export function fetchCategories() {
  return apiClient.get('/products/categories');
}
