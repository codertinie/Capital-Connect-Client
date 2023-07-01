import React, {useState, useEffect} from 'react'
// import {ChatEngineWrapper, Socket, ChatFeed} from 'react-chat-engine'
import { styles } from '../SupportEngine/styles'

const ChatEngine = (props) => {
  return (
    <div
    className='transition-5 '
    style={
        {
            ...styles.chatEngineWindow,
            ...{
                height: props.visible ? '100%' : '0%',
                zIndex:  props.visible ? '100%' : '0%',

            }
        }
    }
    >ChatEngine</div>
  )
}

export default ChatEngine