import React, { useState } from "react";
import { styles } from '../SupportEngine/styles';
import { LoadingOutlined } from '@ant-design/icons';
import Avatar from '../SupportEngine/Avatar';
import axios from "axios";

const EmailForm = (props) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function getOrCreateUser(callback) {
    axios.put('https://api.chatengine.io/users/', {
      username: email,
      secret: email,
      email: email
    }, {
      headers: {
        'Private-Key': process.env.REACT_APP_CE_PRIVATE_KEY
      }
    })
      .then(response => callback(response.data))
      .catch(error => {
        setError("Service Not Available");
        console.error(error);
      });
  }

  function getOrCreateChat(callback) {
    axios.put('https://api.chatengine.io/chats/', {
      usernames: ["admin", email],
      is_direct_chat: true
    }, {
      headers: {
        'Private-Key': process.env.REACT_APP_CE_PRIVATE_KEY
      }
    })
      .then(response => callback(response.data))
      .catch(error => {
        setError("Service Not Available");
        console.error(error);
      });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError(null); // Clear any previous error

    console.log('Sending Email', email);

    getOrCreateUser(user => {
      props.setUser(user);
      getOrCreateChat(chat => {
        props.setChat(chat);
      });
    });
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
          Welcome to our <br /> support 👋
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
          {error && <div style={styles.error}>{error}</div>}
        </form>

        <div style={styles.bottomText}>
          Enter your email <br /> to get started.
        </div>
      </div>
    </div>
  );
}

export default EmailForm;
