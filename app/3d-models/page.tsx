import {getAllModels} from "@/app/lib/models"
import type { Model } from "@/app/types"
import Link from "next/link"

export default async function Models(){
    const models = await getAllModels()
    return (models.map((model:Model) => <Link  key={model.id} href={`/3d-models/${model.id}`}><p>{model.name}</p></Link>))
}