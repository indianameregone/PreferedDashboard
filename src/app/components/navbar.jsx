import Link from "next/link";
import "./style.css"

export default function navbar(){
    return(
        <nav>
            <ul>
                <li>
                    <Link href="/">  Home </Link>
                </li>
                <li>
                    <Link href="/year">Year </Link>
                </li>
                <li>
                    <Link href="/tickets">Tickets </Link>
                </li>
                <li>
                    <Link href="/country">Country </Link>
                </li>
                <li>
                    <Link href="/os">OS </Link>
                </li>
            </ul>
        </nav>
    )
}