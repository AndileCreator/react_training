export default function Template({ photo, name, rating, typeOfDoctor }) {
  return (
    <div className="h-25 flex gap-2 items-center bg-slate-100 rounded-lg shadow-md p-4 mt-4">
      <img src={photo} alt={name} className="rounded-full h-20 w-20" />
      <div>
      <h3 className="font-bold">{name}</h3>
      <p className="flex gap-1 text-sm text-gray-600">⭐{rating} <p className="text-sm text-gray-600">{typeOfDoctor}</p></p>
      </div>
    </div>
  );
}
