import Button from '../ui/Button'

function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-end sm:items-center bg-[url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-spice-950/90" />

      <div className="section-shell relative z-10 pb-10 pt-20 sm:pb-0 sm:pt-28 md:pt-32">
        <span className="section-kicker">Fine Dining · Modern Indian Grill</span>
        <h1 className="font-display text-[2rem] leading-[1.08] tracking-tight text-spice-50 sm:text-5xl md:max-w-3xl md:text-7xl">
          A Warm, Luxurious Culinary Journey at Spicy Garden
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-spice-100/90 sm:section-lead">
          Discover layered spices, handcrafted cocktails, and an intimate ambience curated for elegant evenings.
        </p>
        <div className="mt-7 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
          <Button as="a" href="#reservation" className="w-full sm:w-auto">
            Book a Table
          </Button>
          <Button as="a" href="#menu" variant="secondary" className="w-full sm:w-auto">
            Explore Menu
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero