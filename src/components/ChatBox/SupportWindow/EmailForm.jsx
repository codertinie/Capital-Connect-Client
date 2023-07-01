import React, { useState } from "react"
import { styles } from '../SupportEngine/styles'
import { LoadingOutlined } from '@ant-design/icons'
import Avatar from '../SupportEngine/Avatar'

const EmailForm = props => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  function getOrCreateUser(callback) {
    fetch('https://api.chatengine.io/users/', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Private-Key': process.env.REACT_APP_CE_PRIVATE_KEY
      },
      body: JSON.stringify({
        username: email,
        secret: email,
        email: email
      })
    })
      .then(response => response.json())
      .then(data => callback(data))
      .catch(error => console.error(error))
  }

  function getOrCreateChat(callback) {
    fetch('https://api.chatengine.io/chats/', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Private-Key': process.env.REACT_APP_CE_PRIVATE_KEY
      },
      body: JSON.stringify({
        usernames: ["admin1", email],
        is_direct_chat: true
      })
    })
      .then(response => response.json())
      .then(data => callback(data))
      .catch(error => console.error(error))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    console.log('Sending Email', email)

    getOrCreateUser(user => {
      props.setUser(user)
      getOrCreateChat(chat => props.setChat(chat))
    })
  }

  return (
    <div
      style={{
        ...styles.emailFormWindow,
        ...{
          height: props.visible ? '100%' : '0%',
          opacity: props.visible ? '1' : '0%',
        }
      }}
    >
      <div style={{ height: '0px' }}>
        <div style={styles.stripe} />
      </div>

      <div
        className='transition-5'
        style={{
          ...styles.loadingDiv,
          ...{
            zIndex: loading ? '10' : '-1',
            opacity: loading ? '0.33' : '0',
          }
        }}
      />
      <LoadingOutlined
        className='transition-5'
        style={{
          ...styles.loadingIcon,
          ...{
            zIndex: loading ? '10' : '-1',
            opacity: loading ? '1' : '0',
            fontSize: '82px',
            top: 'calc(50% - 41px)',
            left: 'calc(50% - 41px)',
          }
        }}
      />

      <div style={{ position: 'absolute', height: '100%', width: '100%', textAlign: 'center' }}>
        <Avatar
          style={{
            position: 'relative',
            left: 'calc(50% - 44px)',
            top: '10%',
          }}
        />

        <div style={styles.topText}>
          Welcome to my <br /> support 👋
        </div>

        <form
          onSubmit={e => handleSubmit(e)}
          style={{ position: 'relative', width: '100%', top: '19.75%' }}
        >
          <input
            placeholder='Your Email'
            onChange={e => setEmail(e.target.value)}
            style={styles.emailInput}
          />
        </form>

        <div style={styles.bottomText}>
          Enter your email <br /> to get started.
        </div>
      </div>
    </div>
  )
}

export default EmailForm;
