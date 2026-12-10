export default function Card() {
  return (
    <div>
      <div className="w-max h-20 bg-white shadow-lg">
        <div className="fit-object-cover w-full h-full">
          <img src={imageSrc} alt="Card image"></img>
          <p className="p-4 text-2xl text-center"></p>
          <p className="p-4 text-sm"></p>
        </div>
      </div>
    </div>
  );
}
