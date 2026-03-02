function Contact() {
  return (
    <section id="contact" className="bg-spice-900/40">
      <div className="section-shell grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="max-w-xl">
          <span className="section-kicker">Find Us</span>
          <h2 className="section-title">Contact & Location</h2>
          <div className="mt-6 space-y-3 text-spice-100/85">
            <p className="leading-relaxed">Spicy Garden, 145 Heritage Lane, Chennai, India</p>
            <p>+91 98765 43210</p>
            <p>hello@spicygarden.com</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-sm border border-spice-800">
          <iframe
            title="Spicy Garden location"
            src="https://www.google.com/maps?q=Chennai&output=embed"
            className="h-[320px] w-full border-0 sm:h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export default Contact