import { Header } from '../Components/Header'
import './HomePage.css'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { ProductsGrid } from './ProductsGrid'

export function HomePage({totalQuantity, getCart}) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getHomePageData= async ()=>{
      const response = await axios.get('/api/products');
      setProducts(response.data);
    }
    getHomePageData();

  }, [])

  return (
    <>

      <title>Ecommerce Project</title>

      <Header totalQuantity={totalQuantity} />

      <div className="home-page">

        <ProductsGrid products={products} getCart={getCart} />
        
      </div>
    </>
  )
}