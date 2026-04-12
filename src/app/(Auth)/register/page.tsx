
import Registier from './Registier'

export default function page() {
  return (
    <div className='container mx-auto grid grid-cols-12 gap-2'>
      <div className='col-span-6'></div>
      <div className='col-span-6 shadow-2xl rounded-2xl mt-4 py-10 px-6'>
        <div className='text-center'>
          <h1 className='font-semibold text-3xl '>Create Your Account</h1>
        <p>Start your fresh journey with us today</p>
        </div>

        <Registier/>
      </div>
    </div>
  )
}
