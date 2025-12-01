import { products } from "./data";

export default function Ecommerce() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Mini E-commerce UI</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-lg rounded-xl p-4 flex flex-col items-center"
          >
            <img
              src={product.img}
              alt={product.title}
              className="w-full h-64 object-cover rounded-md"
            />
            <h2 className="text-xl font-bold mt-3">{product.title}</h2>
            <p className="text-gray-600">{product.price}</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
