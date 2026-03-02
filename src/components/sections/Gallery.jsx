import { galleryImages } from '../../data/restaurantData'

function Gallery() {
  return (
    <section id="gallery" className="bg-spice-950">
      <div className="section-shell">
        <span className="section-kicker">Ambience</span>
        <h2 className="section-title">Gallery</h2>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {galleryImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Spicy Garden view ${index + 1}`}
              className="h-64 w-full rounded-sm object-cover sm:h-72 transition-transform duration-300 hover:scale-[1.02]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery