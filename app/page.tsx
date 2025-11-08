import Image from "next/image"
import heroImage from "@/public/hero-image.png"
import Link from "next/link"

export default function Home() {
  return (
    <main>
      <section >
        <div >
          <p>Your go-to platform for 3D printing files</p>
          <h1>Discover what's possible with 3D Printing</h1>
          <p>Join our community of creators and explore a vast library of user-submitted models.</p>
        </div>
        <div>
          <Link href="/3d-models"><h1>Browse Models</h1></Link>
        </div>
        
        <Image
            src={heroImage}
            alt="PrintForge Community - A group of makers collaborating on 3D printing projects"
            width={742}
            height={742}
          
        />
      
      </section>
    </main>
  )
}
