import { fireEvent, render, screen } from "@testing-library/react";
import { assert, vi } from "vitest";
import { ProductDisplay } from "./ProductDisplay";

describe("ProductDisplay", () => {
  const product = {
    id: "123",
    name: "Wireless Headphones",
    price: 199.99,
    description: "Noise-cancelling headphones",
    imageUrl: "",
    inStock: true,
  };

  test("renders product details", () => {
    render(<ProductDisplay product={product} />);

    assert.ok(screen.getByText(product.name));
    assert.ok(screen.getByText("$199.99"));
  });

  test("renders optional information", () => {
    render(
      <ProductDisplay
        product={product}
        showDescription
        showStockStatus/>
    );

    assert.ok(screen.getByText(product.description));
    assert.ok(screen.getByText("In Stock"));
  });

test("calls onAddToCart", () => {
    const onAddToCart = vi.fn();

render(
      <ProductDisplay
        product={product}
        onAddToCart={onAddToCart}/>
    );

    fireEvent.click(
      screen.getByRole("button", { name: /add to cart/i })
    );

    assert.equal(onAddToCart.mock.calls.length, 1);
    assert.equal(onAddToCart.mock.calls[0][0], product.id);
  });
});