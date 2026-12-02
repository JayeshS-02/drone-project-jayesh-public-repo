import type { Metadata } from "next";
import DroneShow from "@/components/DroneShow";

export const metadata: Metadata = {
  title: "Light / Form — Drone Photo Show",
  description: "Turn your photo into a luminous drone light show. Choose an image and watch 4,500 lights form it.",
};

export default function DroneShowPage() {
  return <DroneShow />;
}
