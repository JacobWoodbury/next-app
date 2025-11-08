import type { ModelDetailPageProps } from "@/app/types"
import { getModelById } from "@/app/lib/models"
import Image from "next/image"

export default async function ModelDetailPage({ params }: ModelDetailPageProps) {
  const { id } = await params
  const model = await getModelById(id)
  console.log(model)
  return (
    <>  
    <section>
        <h1>Name: {model.name}</h1>
        <p>{model.description}</p>
        <p>Likes: {model.likes}</p>
        <img
            src={model.image}
            alt={model.description}
            width={742}
            height={742}
          />
        <p>Category: {model.category}</p>
        <p>{model.dateAdded}</p>
    </section>   
    </>
    )
}