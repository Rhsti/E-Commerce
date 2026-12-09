
function Category({products, onCategorySelect}) {
const  categories = [
     { name: "Women", value: "women" },
    { name: "Men", value: "men" },
    { name: "Kids", value: "kids" }
]
  return (
    <section className=" py-6  text-center">
     <h2 className="text-4xl italic  font-medium">Shop by Category</h2>  
     <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 md:px-17">
      {categories.map(category => {
        const product = products.find((product) => product.category === category.value);
        return (
          <div onClick={() => onCategorySelect(category.value)}
           key={category.value} className="relative cursor-pointer">
             <img   className="w-full h-48 object-cover 
             rounded-xl" src={product?.image} alt={product?.title} />
          <div className="absolute bottom-5 left-5 text-white">
                <h3 className="text-2xl font-bold">
                  {category.name}
                </h3>
         </div>
        
          </div>
        )
}    )}
    </div>  
    </section>
  )
}

export default Category