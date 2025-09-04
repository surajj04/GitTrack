export function LoadingSkeleton() {
  return (
    <section className="container mx-auto px-4 py-8" data-testid="loading-skeleton">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full loading-skeleton mb-4"></div>
              <div className="h-6 w-48 loading-skeleton rounded mb-2"></div>
              <div className="h-4 w-32 loading-skeleton rounded mb-4"></div>
              <div className="h-16 w-full loading-skeleton rounded mb-4"></div>
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="h-12 loading-skeleton rounded"></div>
                <div className="h-12 loading-skeleton rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-4">
                <div className="h-16 loading-skeleton rounded"></div>
              </div>
            ))}
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="h-64 loading-skeleton rounded"></div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-6">
            <div className="h-6 w-48 loading-skeleton rounded mb-4"></div>
            <div className="h-40 loading-skeleton rounded"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
