import Image from "next/image";
import Link from "next/link";
export default function Header() {
  return (
    <>
      <div className="w-[100vw] h-[10vh] bg-black flex border-b-2 border-b-white">
        <div className="w-[35vw] h-[10vh] flex justify-center items-center font-extrabold gap-4">
        </div>
        <div className="w-[30vw] h-[10vh] flex justify-center items-center">
          <p className="font-extrabold text-5xl">ROOT</p>
        </div>
        <div className="w-[35vh] h-[10vh] flex justify-center items-center">
          <img src="head.jpeg" alt="" className="w-[20vw] h-[8vh] ml-80" />
        </div>
      </div>
    </>
  );
}
