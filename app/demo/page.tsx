import { redirect } from "next/navigation";

/** /demo on its own lands on the sample desk that shows them all. */
export default function DemoIndex() {
  redirect("/demo/desk");
}
