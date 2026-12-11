import person from "../assets/images/person.svg";
export default function Hero2() {
  return (
    <section>
      <div className="flex mt-3 px-4">
        <h2 className="text-3xl font-bold">
          Health solution <br /> made simple
        </h2>
        <img src={person} alt="Person" className="w-5 h-5 rounded-full mt-10.5" />
      </div>
    </section>
  );
}
