
export interface productTybe{
  id:string;
  title:string;
  images:string[];
  imageCover:string;
  description:string;
  price:number;
  quantity:number;
  ratingsAverage:number;
  ratingsQuantity:number;
  category:categoryTybe;
  brand:brandTybe;
  priceAfterDiscount:number;
}

export interface categoryTybe{
      _id: string,
      name: string,
      slug: string,
      image: string
    }
export interface brandTybe{
      _id: string,
      name: string,
      slug: string,
      image: string
    }