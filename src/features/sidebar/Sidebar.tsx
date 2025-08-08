import { useState } from 'react'

function Sidebar() {
  
    const [isSideOpen, setSideOpen] = useState(false);
    
    return (

    <div>
        <div className='flex'>
            <div className='bg-red-400 '>symbol</div>
            <div>
                <button className='bg-gray-300' onClick={() => {setSideOpen(true)}}>
                    <span>  &#10094; </span>
                
                </button>
            </div>
            
        </div>

        <div>
            <div>Dashboard</div>
            <div>Group</div>
            <div>Setting</div>
            <div>Logout</div>
        </div>

    </div>
  )
}

export default Sidebar