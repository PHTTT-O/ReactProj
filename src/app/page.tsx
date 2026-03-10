import Image from "next/image";
import styles from "./page.module.css";
import Banner from "@/components/Banner"
import Card from "@/components/Card"

export default function Home() {
  return (
    <div>
      <Banner />
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <Card />
      </div>
    </div>
  );
}
