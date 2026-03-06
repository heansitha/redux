import Image from "next/image";
import Card from "./components/card";
import TextCard from "./components/Text-Card";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      
      <TextCard />
    </div>
  );
}
