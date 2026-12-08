import Category from '../components/Category';
import Header from '../components/Header';
import ProductList from '../components/ProductList';
import useProducts from '../hooks/useProducts';
import { useNavigate } from 'react-router-dom';
function Home() {
const { products,loading, error} = useProducts();  
 const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/shop?category=${category}`);
  };

 
  const featuredProducts = products.slice(0, 8);
// const [selectedCategory,setSelectedCategory] = useState('all');

// const productFilter = 
// selectedCategory === 'all' ? 
// products : products.filter((product) => product.category === selectedCategory)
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
       <Category products={products} onCategorySelect={handleCategoryClick}/>

    {/* ProductList */}
    <ProductList productFilter={featuredProducts} />
   
       </>
       )}
    </main>
    </>
  )
}

export default Home