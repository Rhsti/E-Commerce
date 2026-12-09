
function CategorySkeleton() {
  const categories = ["Women", "Men", "Kids"];

  return (
    <section className="py-6 text-center">
      {/* Heading */}
      <h2 className="text-4xl italic font-medium">
        Shop by Category
      </h2>

      {/* Category grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 md:px-17">
        {categories.map((category) => (
          <div
            key={category}
            className="relative w-full h-48 rounded-xl bg-gray-300 animate-pulse"
          >
            {/* Category name placeholder */}
            <div className="absolute bottom-5 left-5">
              <div className="w-24 h-7 bg-gray-400 rounded-md animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategorySkeleton;
