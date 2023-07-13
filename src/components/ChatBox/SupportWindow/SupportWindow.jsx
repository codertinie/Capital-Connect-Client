import React, { useState } from "react";

import { styles } from '../SupportEngine/styles'
import EmailForm from "./EmailForm";
import Chat from "./ChatEngine";


const SupportWindow = props => {
    const [user, setUser] = useState(null);
    const [chat, setChat] = useState(null);
    const [error, setError] = useState(null);

    return (
      <div
        className='transition-5 rounded-lg w-2/3 fixed right-4 bottom-32 pl-4 md:pl-0 '
        style={{
          ...styles.supportWindow,
          ...{ opacity: props.visible ? '1' : '0' }
        }}
      >
        {error && <div style={styles.error}>{error}</div>}
        <EmailForm
          setUser={user => setUser(user)}
          setChat={chat => setChat(chat)}
          setError={error => setError(error)}
          visible={user === null || chat === null}
        />
        <Chat
          visible={user !== null || chat !== null}
          chat={chat}
          user={user}
          setError={error => setError(error)}
        />
      </div>
    );
  };


export default SupportWindow;
