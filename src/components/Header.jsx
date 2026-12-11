import chevronDown from "../assets/images/chevron-down-outline.svg";
import bell from "../assets/images/notifications-outline.svg";


export default function Header() {
  return (
    <header className="flex items-center justify-between mb-7 mt-4 p-4">
      <img
        className="w-9 h-9 rounded-full"
        src="https://cdn.syncfusion.com/blazor/images/image-editor/profile.png"
        alt="Profile"
      ></img>
      <div className="flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2">
        <span className="text-sm">Abuja, Nigeria</span>
        <img src={chevronDown} alt="Chevron Down" className="w-4 h-4" />
      </div>

      <div className="bg-white rounded-full p-2">
        <img src={bell} alt="Bell" className="w-5 h-5" />
      </div>
    </header>
  );
}
