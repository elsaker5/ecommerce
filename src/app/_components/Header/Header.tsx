import { getServerSession } from 'next-auth'
import Link from 'next/link'
import { FaPhoneAlt } from 'react-icons/fa'
import { FaGift, FaRegUser, FaTruck, FaUserPlus } from 'react-icons/fa6'
import { SlEnvolope } from 'react-icons/sl'
import HeaderSession from './HeaderSession'

export default async function Header() {
//   const res= await getServerSession()
  
//   const userName=res?.user?.name;
//   const isAuthenticated= !!userName;
//   console.log("res from",res);
  
  return (
    <div className="flex justify-between border-b py-3.5 px-20 text-gray-600" >
          <div className="flex gap-5">
              <div className="flex items-center  gap-2">
                <span className="text-green-600">
                  < FaTruck/>
                </span>
                <h6>Free Shipping on Orders 500 EGP</h6>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-600">
                <FaGift/>
                </span>
                <h6>New Arrivals Daily</h6>
              </div>                        
          </div>
          <div className="flex  gap-6">
            <div className="flex items-center gap-2">
              <FaPhoneAlt/>
              <a href="#">+1 (800) 123-4567</a>
            </div>
            <div className="flex items-center gap-2">
              <SlEnvolope/>
              <a href="#">support@freshcart.com</a>
            </div>
            <HeaderSession/>

          </div>
        </div>
  )
}
