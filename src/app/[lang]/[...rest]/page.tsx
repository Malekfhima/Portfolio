import { notFound } from "next/navigation";

/** Any unknown address shows the translated 404. */
export default function Unknown() {
  notFound();
}
