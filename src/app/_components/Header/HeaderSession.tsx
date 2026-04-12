"use client"
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { FaRegUser, FaUserPlus } from 'react-icons/fa6'
import SignOutHeader from './SignOutHeader'

export default function HeaderSession() {
    const data= useSession()
    const userName=data.data?.user?.name
    const isAuthenticated= data.status==="authenticated"
  return (
    <div>
        {isAuthenticated ? <>
            
            <div className='flex  gap-4'>
                <div className="flex items-center ">
              <span><FaRegUser/></span>
              <span className='cursor-pointer'>{userName}</span>
            </div>
            <div className="flex items-center ">
              <span><FaUserPlus/></span>
              {/* <Link  href='/profile'>Sign out</Link> */}
              <SignOutHeader/>
            </div>
            </div>
            
            </>:<>
            
            <div className='flex gap-4'>
              <div className="flex items-center gap-2">
              <FaRegUser/>
              <Link  href='/login'>Sign in</Link>
            </div>
            <div className="flex items-center gap-2">
              <FaUserPlus/>
              <Link  href='/register'>Sign up</Link>
            </div>
            </div>
            
            </>}
    </div>
  )
}
