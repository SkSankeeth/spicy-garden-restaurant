function About() {
  return (
    <section id="about" className="bg-spice-900/50">
      <div className="section-shell grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <img
          className="h-[360px] w-full rounded-sm object-cover sm:h-[420px]"
          src="https://images.unsplash.com/photo-1515669097368-22e68427d265?auto=format&fit=crop&w=1200&q=80"
          alt="Elegant restaurant interior"
        />
        <div className="max-w-xl">
          <span className="section-kicker">Our Story</span>
          <h2 className="section-title">Where Heritage Spices Meet Contemporary Elegance</h2>
          <p className="section-lead mt-5 md:mt-6">
            Spicy Garden was born from a passion for reimagining classic flavors with modern finesse. Every dish is
            thoughtfully composed using seasonal ingredients, traditional techniques, and a touch of fire.
          </p>
          <p className="mt-4 text-spice-100/82">
            From intimate dinners to family celebrations, our space is designed to feel warm, refined, and timeless.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About