import { ShoppingCart, House, Store } from "lucide-react"
import { Link } from "react-router"
import styles from "./Header.module.css"
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <h3> MB Shopping</h3>
      </div>
      <nav className={styles.nav}>
        <Link to="/">
          <House /> Home
        </Link>
        <Link to="/Shop">
          <Store /> Shop
        </Link>
        <Link to="/Cart">
          <ShoppingCart />
        </Link>
      </nav>
    </header>
  )
}
