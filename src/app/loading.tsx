import React from 'react'
import { PulseLoader } from 'react-spinners'

export default function loading() {
  return (
    <div className='flex justify-center items-center h-screen'>
        <PulseLoader />
    </div>
  )
}
