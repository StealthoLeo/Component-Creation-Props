import type { ProductDisplayProps } from "../../types";

export function ProductDisplay({
  product,
  showDescription = false,
  showStockStatus = false,
  onAddToCart,
  children,
}: ProductDisplayProps) {
  return (
    <section className="card w-96 bg-white shadow-sm">
      <div className="card-body">
        <span className="badge badge-warning self-end">Most Popular</span>

        <h2 className="font-extrabold text-black">{product.name}</h2>
        <p className="text-blue-600">${product.price}</p>

        {showDescription && <p>{product.description}</p>}

        {showStockStatus && (
          <p className={product.inStock ? "text-green-600" : "text-red-600"}>
            {product.inStock ? "In Stock" : "Out of Stock"}
          </p>
        )}

        <button
          type="button"
          className="btn btn-primary mt-6"
          onClick={() => onAddToCart?.(product.id)}
        >
          Add to cart
        </button>

        {children}
      </div>
    </section>
  );
}