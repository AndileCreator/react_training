export default function Card({ image, title, content }) {
  return (
    <div className="ml-4 w-56 bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105">
      <img className="w-full h-32 object-cover" src={image} alt={title} />
      <div className="p-3">
        <h3 className="text-lg font-semibold text-center">{title}</h3>
        <p className="text-sm text-gray-600 text-center mt-2">{content}</p>
        <button className="mt-3 w-full py-2 text-sm bg-blue-500 text-white rounded hover:bg-red-600">
          Buy Now
        </button>
      </div>
    </div>
  );
}
