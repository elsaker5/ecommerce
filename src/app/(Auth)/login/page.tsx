
import Login from './Login'

export default function page() {
  return (
    <div className='container mx-auto grid grid-cols-8 gap-2'>
      <div className='col-span-4'></div>
      <div className='col-span-4 shadow-2xl rounded-2xl mt-4 py-10 px-6'>
        <div className='text-center'>
          <h1 className='font-semibold text-3xl pb-3'><span className='text-[#16A34A] '>Fresh</span>Cart</h1>
          <h2 className='font-semibold text-3xl pb-1'>Welcome Back!</h2>
        <p>Sign in to continue your fresh shopping experience</p>
        </div>
        
        <Login/>
      </div>
    </div>
  )
}
