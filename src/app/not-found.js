import Link from "next/link";
import classes from "./not-found.module.css";
export default function NotFound() {
  return <div className={classes["not-found"]}>
    <h3>404</h3>
    <p>Page Not Found!!</p>
    <Link href="/">Go Home</Link>
  </div>
}