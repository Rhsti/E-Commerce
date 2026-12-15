import { Link, useSearchParams } from 'react-router-dom';
import useProducts from '../hooks/useProducts'
import { FaArrowRight } from 'react-icons/fa';
import { useState } from 'react';
import { FaStar } from 'react-icons/fa6';
import ProductSkeleton from '../components/ProductSkeleton';
import useCartStore from '../store/cartStore'

function Shop() {
  const {products,loading,error} = useProducts()
const [searchParams, setSearchParams] = useSearchParams();
const [search, setSearch] = useState('');
const [minPrice, setMinPrice] = useState("");
const [maxPrice, setMaxPrice] = useState("");
const [minRating, setMinRating] = useState("0");
const [sortBy, setSortBy] = useState("default");
const selectedCategory = searchParams.get("category") || "all";
const addToCart = useCartStore((state) => state.addToCart)

 const filteredProducts = products.filter((product) => {
      const matchesCategory =
    selectedCategory === "all" ||
    product.category === selectedCategory;

  const matchesSearch =
    product.title.toLowerCase().includes(search.toLowerCase());

  const matchesMinPrice =
    minPrice === "" || product.price >= Number(minPrice);
  
  const matchesMaxPrice =
    maxPrice === "" || product.price <= Number(maxPrice);

  const matchesRating =
    Number(product.rating) >= Number(minRating);

  return (
    matchesCategory &&
    matchesSearch &&
    matchesMinPrice &&
    matchesMaxPrice &&
    matchesRating
  );
});
const productPrice = products.length
  ? Math.ceil(Math.max(...products.map(p => Number(p.price))) / 10) * 10
  : 1000;

const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortBy === "price-low") {
    return a.price - b.price;
  }

  if (sortBy === "price-high") {
    return b.price - a.price;
  }

  if (sortBy === "rating") {
    return b.rating - a.rating;
  }

  return 0;
});

  return (
    
    <div className='flex flex-col md:flex-row items-start gap-6 w-full'>
    
<section className='lg:w-1/6 md:w-1/4  w-full shrink-0 md:bg-gray-100 md:ml-5 md:mt-12 rounded-2xl'>
  
  <div className=" px-5 mt-8 pb-10">
   
 {/* display matching max price  */}
  <div >
    <h2 className='block text-2xl font-medium mb-2'>Price Range</h2>
    <label className="block text-sm font-medium mb-2">
         Min Price: €{minPrice || productPrice}
    </label>
    <input
     type="range"
        min="0"
        max={productPrice}
        step="10"
        value={minPrice || productPrice}
      onChange={(e) => setMinPrice(e.target.value)}
      className="w-full  px-4 py-3 cursor-pointer accent-slate-500"
    />
    {/* display matching max price  */}

    <label className="block text-sm font-medium mb-2">
         Maximum Price: €{maxPrice || productPrice}
    </label>
    <input
        type="range"
        min="0"
        max={productPrice}
        step="10"
        value={maxPrice || productPrice}
      onChange={(e) => setMaxPrice(e.target.value)}
      className="w-full px-4 py-3 cursor-pointer accent-slate-500"
    />
  </div> 
 

 {/*display matching min rating  */}
  <div className='my-15'>
    <hr/>
    <label className="block text-xl mt-8 font-medium mb-2">
      Minimum Rating
    </label>
    <select
      value={minRating}
      onChange={(e) => setMinRating(e.target.value)}
      className="w-full border cursor-pointer border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-slate-400"
    >
      <option value="0">All Ratings</option>
      <option value="3">3+ Stars</option>
      <option value="4">4+ Stars</option>
      <option value="5">5+ Stars</option>
    </select>
  </div><hr/>
   
    {/* display matching sortby */}
    <label className="block  font-medium mt-8 mb-2 text-xl">
     Sort By
    </label>
  <select className="w-full  border border-gray-300 rounded-lg px-4 py-3
   bg-white outline-none focus:ring-2 focus:ring-slate-400 cursor-pointer"

  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
>
  <option value="default">Default Sorting</option>
  <option value="price-low">Price: Low to High</option>
  <option value="price-high">Price: High to Low</option>
  <option value="rating">Highest Rating</option>
</select>
</div>
</section>

    <section className='md:flex-1 md:min-w-0'>
      <div className="  flex flex-col md:flex-row md:justify-around mt-8 md:ml-3 mx-2 md:mx-0 gap-3 ">
        {/* search input */}
  <input
    type="text"
    placeholder="Search for products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="md:w-1/2 w-full border border-gray-300 rounded-full px-5
     py-3 outline-none focus:ring-2 focus:ring-slate-400 "
  />
    {/* show all product btn */}
   <button
    className="text-lg font-medium text-blue-300 cursor-pointer hover:text-blue-500 transition-colors"
      onClick={() => {
    setSearchParams({});
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("0");
    setSortBy("default");
  }}
  >
    Show all products <FaArrowRight className="inline ml-2" />
  </button>
</div>

        
    <div className="grid grid-cols-1  xl:grid-cols-4 md:grid-cols-2 
       gap-6  md:pt-25 px-5 pt-20 ">
        
        
    {/* Loading skeletons */}
   {loading &&
      Array.from({ length: 8 }).map((_, index) => (
        <ProductSkeleton key={index} />
      ))
    }

    {/* Error message */}
    {!loading && error && (
      <p role="alert" className="text-red-500">
        Error: {error}
      </p>
    )}

    {/* Empty products */}
    {!loading && !error && sortedProducts.length === 0 && (
      <p className="text-gray-500 text-lg">
        No products found.
      </p>
    )}

    
      
    {!loading && !error && sortedProducts.length > 0 && (

        <>
      
        {sortedProducts.map((product) => (
       
         <div key={product._id} className=" bg-sky-100  w-full md:h-100 h-125
            rounded-2xl " >
            <Link to={`/product/${product._id}`}  key={product._id}>

            <img className="w-full md:h-50 h-80 object-cover 
             rounded-xl " src={product.image} alt={product.title} />
            <p className="pl-1 font-bold my-1 text-2xl" >{product.title}</p>
           <div className="flex items-center gap-1 pl-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  className={
                    star <= Number(product.rating)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}

              <span className="text-sm text-gray-600 ml-1">
                ({product.rating})
              </span>
            </div>
             <p className="pl-1  mb-3 text-2xl font-bold  ">${product.price}</p>
                </Link>
             <div className="w-full px-4">

             <button className='bg-black rounded-2xl
              py-2 w-full text-white cursor-pointer '
              onClick={() => addToCart(product,1)}>Add to Cart</button>
           
            </div>
            </div>
        
         
        ))}

        
        </>
       )}
     
       
       
    </div>
   
    </section>

    </div>
  )
}

export default Shop