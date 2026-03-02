import { testimonials } from '../../data/restaurantData'

function Testimonials() {
  return (
    <section className="bg-spice-900/40">
      <div className="section-shell">
        <span className="section-kicker">Guest Love</span>
        <h2 className="section-title">Testimonials</h2>

        <div className="mt-9 grid gap-5 md:grid-cols-3 md:gap-6">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-sm border border-spice-800 bg-spice-950/80 p-6 md:p-7">
              <p className="text-[15px] leading-relaxed text-spice-100/85">“{item.quote}”</p>
              <p className="mt-6 font-display text-[1.35rem] leading-tight text-spice-300">{item.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials