import { useState } from 'react';
import Category from '../components/Category';
import Header from '../components/Header';
import ProductList from '../components/ProductList';
import useProducts from '../hooks/useProducts';
function Home() {
const { products,loading, error} = useProducts();  
 
const [selectedCategory,setSelectedCategory] = useState('all');

const productFilter = 
selectedCategory === 'all' ? 
products : products.filter((product) => product.category === selectedCategory)
return (
 <>
       {/* header */}
   <Header/>
    
    {/* main */}
   <main >
        {loading && <p>Loading products...</p>}

        {error && <p role="alert">Error: {error}</p>}
    
      
       {!loading && !error && (
       <>
       <Category products={products} setSelectedCategory={setSelectedCategory}/>

    {/* ProductList */}
    <ProductList productFilter={productFilter} setSelectedCategory={setSelectedCategory}/>
   
       </>
       )}
    </main>
    </>
  )
}

export default Home