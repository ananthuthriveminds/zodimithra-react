
const ParagraphSkeleton = () => {
  return (
    <div className="space-y-2">
      {[100, 100, 80].map((width, index) => (
        <div
          key={index}
          className="h-4 overflow-hidden rounded-full bg-gray-200"
          style={{ width: `${width}%` }}
        >
          <div className="h-full w-full animate-shimmer bg-linear-to-r from-transparent via-white/60 to-transparent" />
        </div>
      ))}
    </div>
  );
};

export default ParagraphSkeleton