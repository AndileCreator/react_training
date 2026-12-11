import brain from "../assets/images/brain-bold.svg";
import heart from "../assets/images/favorite.svg";
import kidney from "../assets/images/kidneys.svg";
import stomach from "../assets/images/stomach-cancer-outline.svg";
import filledDot from "../assets/images/dot-fill-24.svg";
import emptyDot from "../assets/images/dot-24.svg";
export default function Services() {
  return (
    <section>
      <div>
        <div className="flex justify-between px-4 mt-4">
          <h3 className="font-bold">Doctors Speciality</h3>
          <p className="rounded-full bg-slate-100 h-8 w-20 flex items-center justify-center">
            See All
          </p>
        </div>
        <div className="bg-slate-200 h-40 rounded-lg mt-2 mx-4 flex items-center justify-center justify-between gap-8 px-4">
          <div>
            <img
              src={brain}
              alt="Brain"
              className="w-16 h-16 rounded-full bg-orange-100"
            />
            <p className="text-center">
              Brain <br /> Doctor
            </p>
          </div>
          <div>
            <img
              src={heart}
              alt="Heart"
              className="w-16 h-16 rounded-full bg-blue-100"
            />
            <p className="text-center">
              Heart <br /> Doctor
            </p>
          </div>
          <div>
            <img
              src={kidney}
              alt="Kidney"
              className="w-16 h-16 rounded-full bg-purple-100"
            />
            <p className="text-center">
              Kidney <br /> Doctor
            </p>
          </div>
          <div>
            <img
              src={stomach}
              alt="Stomach"
              className="w-16 h-16 rounded-full bg-green-100"
            />
            <p className="text-center">
              Stomach <br /> Doctor
            </p>
          </div>
        </div>
        <div className="flex justify-center mt-4">
          <div>
            <img src={emptyDot} alt="Empty Dot" />
          </div>
          <div className="w-4 h-4">
            <img src={filledDot} alt="Filled Dot" />
          </div>
          <div>
            <img  src={emptyDot} alt="Empty Dot" />
          </div>
        </div>
      </div>
    </section>
  );
}
