import React from 'react'
const assets = require('../assets/assets')

const Sidebar = ({selectedUser,setSelectedUser})=> {
  return (
    <div>
      <div className='pb-5'>
        <div className='flex justify-between items-center'>
          <img src={assets.logo} alt="logo" className='max-w-40' />
          <div className='relative py-2 group'>
                <img src={assets.menu_icon} alt="menu" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar