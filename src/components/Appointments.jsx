import call from "../assets/images/call-outline.svg";
export default function Appointments() {
  return (
    <section className="mt-4 px-4">
      <h6 className="text-md font-semibold mb-4">Upcoming Schedule</h6>
      <div className="bg-blue-500 h-40 rounded-lg p-3">
        <div className="flex justyfy-between items-center gap-3">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.iiletYmP-5BSXYDIij4LYgHaKO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Appointment"
            className="w-15 h-15 rounded-full"
          />
          <h4 className="text-lg text-white ">
            Dr. Zulu
            <h6 className="text-sm text-white ">Zwelithini Hospital</h6>
          </h4>
          <div className="ml-auto">
            <img
              src={call}
              className="w-15 h-15 rounded-full rounded-full bg-white p-2"
            ></img>
          </div>
        </div>
        <div className="flex gap-4 items-center mt-13">
            <p className="text-white">🗓️ November 30, 2024</p>
            <p className="text-white">⏱️ 10:00 to 11:00</p>
        </div>
      </div>
    </section>
  );
}
