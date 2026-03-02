import { menuCategories } from '../../data/restaurantData'

function Menu() {
  return (
    <section id="menu" className="bg-spice-900/40">
      <div className="section-shell">
        <span className="section-kicker">Curated Selection</span>
        <h2 className="section-title">Full Menu</h2>

        <div className="mt-8 grid gap-4 sm:mt-9 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {menuCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-sm border border-spice-800 bg-spice-950/70 p-5 sm:p-6 md:p-7"
            >
              <h3 className="font-display text-[1.75rem] leading-tight text-spice-50 sm:text-3xl">{category.title}</h3>
              <ul className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
                {category.items.map((item) => (
                  <li key={item.name} className="border-b border-spice-800/90 pb-3.5 sm:pb-4 last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[15px] font-medium leading-snug text-spice-100">{item.name}</p>
                      <p className="text-sm font-medium tracking-wide text-spice-300">{item.price}</p>
                    </div>
                    <p className="mt-1 text-xs text-spice-100/70 sm:mt-1.5 sm:text-sm">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu