import React from 'react';
import Navbar from '../components/Navbar';
import MakerStories from '../components/MakerStories';
import ProductList from '../components/ProductList';
import ShippingSection from '../components/ShippingSection';
import { Product } from '@/Product';

const sampleProducts: Product[] = [
  { id: '1', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '2', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '3', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '4', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '5', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '6', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '7', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '8', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '9', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '10', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
  { id: '11', name: 'Product name', imageUrl: 'https://res.cloudinary.com/udbteywo/image/upload/f_auto,q_auto/samples/ecommerce/leather-bag-gray.jpg' },
];

export default function HomePage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <MakerStories />
      <ProductList products={sampleProducts} />
      <ShippingSection />
    </main>
  );
}