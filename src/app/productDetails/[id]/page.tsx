import { getProductsDetails } from "@/api/services/route";
import { productTybe } from "@/api/type";

export default async function page({params}:{params :Promise<{id:string}>}) {
    
   const id= (await params).id
    
     
      const dataDetails=await getProductsDetails(id)
  return (
        <div className="grid container gap-8 mx-auto  mt-10 grid-cols-4 ">
        <div className="col-span-1 p-3.5 shadow overflow-hidden rounded-2xl" >
            <img  src={dataDetails?.imageCover} alt="" />
            <div className="flex justify-between ">
            {dataDetails?.images.map(img=> <img className="w-1/4" src={img} alt={dataDetails.title} />)}
            </div>
        </div>
        <div className="col-span-3 p-5 rounded-2xl shadow" >
            
                <div className="flex gap-3 ">
                <p className="bg-green-200/50 text-green-700/60 px-1.5 py-3 rounded-full text-xs ">{dataDetails?.category.name}</p>
            <p className="bg-gray-100 text-[#364153]  px-1.5 py-3 rounded-full text-xs ">{dataDetails?.brand.name}</p> 
            </div >
                <div className="mt-3.5">
                    <h1 className="text-3xl font-bold">{dataDetails?.title}</h1>
                </div>

            
            
        </div>
    </div>
  )
}
