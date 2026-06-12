import { notFound } from 'next/navigation';
import ProductDetail from './ProductDetail';
import { products, getProductById } from '@/lib/products';

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  return {
    title: product ? `${product.name} — Sacred Tibet` : 'Product — Sacred Tibet',
    description: product?.description,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
