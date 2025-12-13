import type { Route } from "./+types/home";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Caleir" },
    { name: "description", content: "An app that takes timetable and generates calendar info for you" },
  ];
}

export default function Home() {
 return <h1>home</h1>

}
