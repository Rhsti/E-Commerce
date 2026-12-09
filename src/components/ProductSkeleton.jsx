
function ProductSkeleton() {
  return (
    <div
      className="bg-sky-100 w-full h-125 rounded-2xl"
      aria-hidden="true"
    >
      {/* Image skeleton */}
      <div className="w-full h-80 bg-gray-300 rounded-xl animate-pulse" />

      {/* Title skeleton */}
      <div className="pl-1 my-1">
        <div className="w-4/5 h-7 bg-gray-300 rounded-md animate-pulse" />
      </div>

      {/* Rating skeleton */}
      <div className="flex items-center gap-1 pl-1 mb-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <div
            key={star}
            className="w-4 h-4 rounded-full bg-gray-300 animate-pulse"
          />
        ))}
        <div className="w-8 h-4 ml-1 bg-gray-300 rounded animate-pulse" />
      </div>

      {/* Price skeleton */}
      <div className="pl-1 mb-3">
        <div className="w-24 h-7 bg-gray-300 rounded-md animate-pulse" />
      </div>

      {/* Button skeleton */}
      <div className="w-full px-4">
        <div className="w-full h-10 bg-gray-300 rounded-2xl animate-pulse" />
      </div>
    </div>
  );
}

export default ProductSkeleton;
