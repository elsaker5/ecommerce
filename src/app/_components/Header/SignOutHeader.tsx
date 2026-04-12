import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
export default  function SignOutHeader() {
  const router=  useRouter()
async function myHandleLogout(){
await signOut({redirect:false})
router.push('/login')
}

  return (
    <div>
        <span onClick={myHandleLogout}  className='cursor-pointer'>Sign out</span>
    </div>
  )
}
