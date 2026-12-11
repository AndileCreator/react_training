import options from "../assets/images/options.svg";
import searchIcon from "../assets/images/search (1).svg"
export default function Search() {
  return (
    <section className="mt-4 px-4">
      <div className="flex items-center gap-2 bg-slate-100 rounded px-4 py-2">
        <img src={searchIcon} alt="Search" className="w-5 h-5" />
        <input type="text" placeholder="health packages"/>
        <img src={options} alt="Options" className="w-5 h-5 bg-white rounded ml-auto h-8 w-8" />
      </div>
    </section>
  );
}