import Button from '../ui/Button'

function Reservation() {
  return (
    <section id="reservation" className="bg-spice-950">
      <div className="section-shell grid gap-7 sm:gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="max-w-xl">
          <span className="section-kicker">Reserve</span>
          <h2 className="section-title">Book Your Table</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-spice-100/85 sm:section-lead sm:mt-5 md:mt-6">
            Reserve your seat for a curated dining experience. We recommend booking in advance for weekends.
          </p>
        </div>

        <form className="space-y-3.5 rounded-sm border border-spice-800 bg-spice-900/60 p-5 sm:space-y-4 sm:p-6 md:p-7">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-sm border border-spice-700 bg-spice-950 px-3.5 py-2.5 text-sm text-spice-100 outline-none transition-colors placeholder:text-spice-300/70 focus:border-spice-400 sm:px-4 sm:py-3"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-sm border border-spice-700 bg-spice-950 px-3.5 py-2.5 text-sm text-spice-100 outline-none transition-colors placeholder:text-spice-300/70 focus:border-spice-400 sm:px-4 sm:py-3"
          />
          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
            <input
              type="date"
              className="w-full rounded-sm border border-spice-700 bg-spice-950 px-3.5 py-2.5 text-sm text-spice-100 outline-none transition-colors focus:border-spice-400 sm:px-4 sm:py-3"
            />
            <input
              type="time"
              className="w-full rounded-sm border border-spice-700 bg-spice-950 px-3.5 py-2.5 text-sm text-spice-100 outline-none transition-colors focus:border-spice-400 sm:px-4 sm:py-3"
            />
          </div>
          <input
            type="number"
            min="1"
            placeholder="Guests"
            className="w-full rounded-sm border border-spice-700 bg-spice-950 px-3.5 py-2.5 text-sm text-spice-100 outline-none transition-colors placeholder:text-spice-300/70 focus:border-spice-400 sm:px-4 sm:py-3"
          />
          <textarea
            rows="3"
            placeholder="Special requests"
            className="w-full rounded-sm border border-spice-700 bg-spice-950 px-3.5 py-2.5 text-sm text-spice-100 outline-none transition-colors placeholder:text-spice-300/70 focus:border-spice-400 sm:px-4 sm:py-3"
          />
          <Button type="button" className="mt-1 w-full sm:mt-1.5">
            Confirm Reservation
          </Button>
        </form>
      </div>
    </section>
  )
}

export default Reservation