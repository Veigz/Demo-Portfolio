import Image from "next/image";
import Button from "./components/Button";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div>
      <div>
        <p> This is My Stylesheet</p>
        <h1 className= "heading1"> This is My Heading 1 </h1>
        <h2 className= "heading2"> This is My Heading 2</h2>
        <Navbar />
        <Button text={"Click me"} />
      </div>
    </div>
  );
}
