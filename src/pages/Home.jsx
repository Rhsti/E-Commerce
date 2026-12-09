import Category from '../components/Category';
import CategorySkeleton from '../components/CategorySkeleton';
import Header from '../components/Header';
import ProductList from '../components/ProductList';
import ProductSkeleton from '../components/ProductSkeleton';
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

   {/* Loading skeletons */}
 
  {loading && (
    <>
     {/* Category loading */}
    <CategorySkeleton />

  <section className="mt-10 mb-2 py-10 min-h-screen">

    {/* Same heading as ProductList */}
    <div className="flex flex-col md:flex-row
      md:justify-around pt-4 items-center">

      <h2 className="text-3xl italic font-medium">
        Featured Products
      </h2>
    </div>

    {/* Exactly the same grid as ProductList */}
    <div className="grid grid-cols-1 xl:grid-cols-4 md:grid-cols-2
      gap-6 md:pt-25 px-5 pt-20">

      {Array.from({ length: 8 }).map((_, index) => (
        <ProductSkeleton key={index} />
      ))}

    </div>
    </section>
    </>
    )}


     {/* Error message */}
    {!loading && error && (
      <p role="alert" className="text-red-500">
        Error: {error}
      </p>
    )}

    
    {!loading && !error && featuredProducts.length === 0 && (
      <p className="text-gray-500 text-lg">
        No products found.
      </p>
    )}
       {!loading && !error && featuredProducts.length > 0 && (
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