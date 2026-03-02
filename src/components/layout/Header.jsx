import Button from '../ui/Button'
import { navItems } from '../../data/restaurantData'

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 md:px-10 md:py-6">
        <a href="#hero" className="font-display text-[1.65rem] tracking-wide text-spice-50 md:text-3xl">
          Spicy Garden
        </a>

        <ul className="hidden items-center gap-9 text-xs tracking-[0.12em] text-spice-100/90 uppercase lg:flex">
          {navItems.map((item) => (
            <li key={item.label}>
              <a className="transition-colors duration-300 hover:text-spice-300" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <Button as="a" href="#reservation" variant="secondary" className="hidden sm:inline-flex">
          Reserve
        </Button>
      </nav>
    </header>
  )
}

export default Header