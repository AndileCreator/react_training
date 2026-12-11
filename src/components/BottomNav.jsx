import book from "../assets/images/book-line-duotone.svg";
import house from "../assets/images/house-alt-1-fill-sharp.svg";
import profile from "../assets/images/profile.svg";
import history from "../assets/images/outline-history.svg";

export default function BottomNav() {
  return (
    <nav className="fixed h-25 bottom-0 left-0 right-0 bg-slate-100 flex justify-around items-center px-4">
        <div> <img src={house} alt="Home" className="w-8 h-8" /> <p className="text-blue mt-2 items-center">Home</p> </div>
        <div> <img src={book} alt="Bookmark" className="w-8 h-8" /> <p className="mt-2 items-center">Bookmark</p> </div>
        <div> <img src={history} alt="History" className="w-8 h-8" /> <p className="mt-2 items-center">History</p> </div>
        <div> <img src={profile} alt="Me" className="w-8 h-8" /> <p className="mt-2 items-center">Me</p> </div>
    </nav>
  );
}