import React from 'react'
import Navbar from '../../Admin/Navbar'
import { ChatEngine, ChatFeed, ChatSocket } from 'react-chat-engine'


const AdminSupport = () => {
  return (
    <div>
        <Navbar />
        <div className='pl-64'>
         <ChatEngine
        projectID={process.env.REACT_APP_CE_PROJECT_ID}
        userName='admin'
        userSecret='pass123'
        height='calc(100vh -20px)'

        />
           {/* <ChatEngine
         projectID={process.env.REACT_APP_CE_PROJECT_ID}
         userName='admin1'
         userSecret='pass123'
         height='calc(100vh -20px)'
       >
         <ChatSocket />
         <ChatFeed  />
       </ChatEngine> */}
        </div>

    </div>
  )
}

export default AdminSupport