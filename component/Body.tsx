import Image from "next/image";
import Link from "next/link";
export default function Body() {
  return (
    <>
      <div className="w-[100vw] h-[60vh] border-b-2 border-b-white flex justify-center items-center">
        <img src="body.png" alt="" className="w-full h-[55vh]" />
      </div>
      <div className="w-[100vw] h-[70vh] bg-black text-3xl font-extrabold border-b-2 border-b-white ">
        <p className="ml-20 mt-10">Санал болгож буй шош..</p>
        <div className="flex gap-5">
          <img
            src="bean1.png"
            alt=""
            className="w-[25vw] h-[50vh] ml-20 mt-10"
          />
          <img src="bean2.png" alt="" className="w-[25vw] h-[50vh] mt-10" />
        </div>
      </div>
      <div className="w-[100vw] h-[120vh] bg-black text-3xl font-extrabold border-b-2 border-b-white ">
        <p className="ml-20 mt-10">Coffee's</p>
        <div className="w-[100vw] h-[50vh] flex gap-5 mt-10">
          <img src="ame.png" alt="" className="w-[25vw] h-[40vh] ml-20" />
          <img src="capp.png" alt="" className="w-[25vw] h-[40vh] ml-20" />
          <img src="crem.png" alt="" className="w-[25vw] h-[40vh] ml-20" />
        </div>
        <div className="w-[100vw] h-[50vh] flex gap-5 mt-10">
          <img src="hoos.png" alt="" className="w-[25vw] h-[40vh] ml-20" />
          <img src="jela.png" alt="" className="w-[25vw] h-[40vh] ml-20" />
          <img src="esp.png" alt="" className="w-[25vw] h-[40vh] ml-20" />
        </div>
      </div>
      <div className="w-[100vw] h-[70vh] bg-black text-3xl font-extrabold border-b-2 border-b-white ">
        <p className="ml-20 mt-10">Бидний тухай</p>
        <div className="w-[100vw] h-[50vh] flex gap-8 mt-10">
          <img src="brew.png" alt="" className="w-[43vw] h-[50vh] ml-20" />
          <img src="sour.png" alt="" className="w-[43vw] h-[50vh]" />
        </div>
      </div>
      <div className="w-[100vw] h-[130vh] bg-black text-3xl font-extrabold border-b-2 border-b-white ">
        <p className="ml-20 mt-10">Салбарууд</p>
        <div className="w-[100vw] h-[110vh] flex flex-col ml-20 gap-5 mt-10">
          <img src="monn.png" alt="" className="w-[88vw] h-[50vh]" />
          <img src="foun.png" alt="" className="w-[88vw] h-[50vh]" />
        </div>
      </div>
    </>
  );
}
