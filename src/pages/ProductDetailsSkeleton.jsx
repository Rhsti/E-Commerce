function ProductDetailsSkeleton() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 md:p-16 animate-pulse">

      {/* Image skeleton */}
      <div className="bg-gray-300 rounded-2xl h-96"></div>

      {/* Product information skeleton */}
      <div className="space-y-5">
        <div className="bg-gray-300 h-8 w-3/4 rounded"></div>
        <div className="bg-gray-300 h-6 w-1/4 rounded"></div>
        <div className="bg-gray-300 h-4 w-full rounded"></div>
        <div className="bg-gray-300 h-4 w-5/6 rounded"></div>
        <div className="bg-gray-300 h-12 w-40 rounded-full"></div>
      </div>

    </section>
  );
}

export default ProductDetailsSkeleton;