import { signatureDishes } from '../../data/restaurantData'

function SignatureDishes() {
  return (
    <section id="dishes" className="bg-spice-950">
      <div className="section-shell">
        <span className="section-kicker">Chef Highlights</span>
        <h2 className="section-title">Signature Dishes</h2>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {signatureDishes.map((dish) => (
            <article
              key={dish.name}
              className="overflow-hidden rounded-sm border border-spice-800 bg-spice-900/60 transition-transform duration-300 hover:-translate-y-1"
            >
              <img className="h-56 w-full object-cover" src={dish.image} alt={dish.name} />
              <div className="space-y-3 p-6 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[1.65rem] leading-tight text-spice-50">{dish.name}</h3>
                  <p className="text-sm font-semibold tracking-wide text-spice-300">{dish.price}</p>
                </div>
                <p className="text-sm leading-relaxed text-spice-100/80">{dish.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SignatureDishes