import img1 from '../assets/group-graduation.jpg'
import img2 from '../assets/pattern-drafting-class.jpg'
import img3 from '../assets/proud-graduate.jpg'
import img4 from '../assets/batch-2026.jpg'
import img5 from '../assets/certificate-presentation.jpg'
import img6 from '../assets/diploma-fashion-designing.jpg'
import img7 from '../assets/image.jpeg'
import img8 from '../assets/image3.jpeg'
import img9 from '../assets/image5.jpeg'
import img10 from '../assets/image6.jpeg'
import img11 from '../assets/image7.jpeg'
import img12 from '../assets/image8.jpeg'
import img13 from '../assets/image9.jpeg'
import img14 from '../assets/image10.jpeg'
import img15 from '../assets/image11.jpeg'
import img16 from '../assets/image12.jpeg'
import img17 from '../assets/image13.jpeg'

const galleryItems = [
  { src: img1, title: 'Graduation Day' },
  { src: img2, title: 'Pattern Drafting' },
  { src: img3, title: 'Skill Showcase' },
  { src: img4, title: 'Batch 2026' },
  { src: img5, title: 'Certificate Presentation' },
  { src: img6, title: 'Diploma Showcase' },
  { src: img7, title: 'Studio Moment' },
  { src: img8, title: 'Class Practice' },
  { src: img9, title: 'Sewing Detail' },
  { src: img10, title: 'Instructor Demo' },
  { src: img11, title: 'Student Project' },
  { src: img12, title: 'Workshop' },
  { src: img13, title: 'Finished Garment' },
  { src: img14, title: 'Cutting Table' },
  { src: img15, title: 'Pattern Work' },
  { src: img16, title: 'Fabric Selection' },
  { src: img17, title: 'Studio View' },
]

export default function GalleryPage() {
  return (
    <section className="page-section">
      <div className="page-header">
        <p className="eyebrow">Gallery</p>
        <h1>Learning that is practical, inspiring, and personal.</h1>
        <p>The academy creates an environment where creativity and skill development go hand in hand.</p>
      </div>

      <div className="gallery-grid">
        {galleryItems.map((item, idx) => (
          <article key={idx} className="gallery-card">
            <div className="gallery-visual">
              <img src={item.src} alt={item.title} />
            </div>
            <h3>{item.title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
