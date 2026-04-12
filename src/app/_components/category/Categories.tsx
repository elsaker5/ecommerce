import { getAllCategories } from "@/api/services/route"

export default async function Categories() {
  const ALlCategories= await getAllCategories()
  return (
    <div className="mt-20 container mx-auto">
        <div className="flex justify-between items-center pb-15">
    <h2 className="text-3xl font-bold">Shop By Category</h2>
    <h2>View All Categories</h2>
        </div>
        <div className="grid grid-cols-6 gap-3">
        {ALlCategories?.map(cat=>
            <div key={cat._id} className="shadow flex justify-center items-center flex-col py-5 rounded-xl">
                    <img className="w-20 h-20 overflow-hidden rounded-full" src={cat.image} alt={cat.name} />
                    {cat.name}
            </div> 
        )}
    </div>
    </div>
  )
}
