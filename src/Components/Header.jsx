import React from 'react'

const Header = () => {
  return (
    <>
     <div className='bg-black text-center h-16 text-white flex items-center justify-between px-5 py-2 mt-5 rounded'> 
<h2>Header</h2>
<div className='flex gap-8'>
  <h4>About</h4>
  <h4>Blog</h4>
  <h4>Career</h4>
  <h4>Help</h4>
</div>


  </div>
    </>
  )
}

export default Header;