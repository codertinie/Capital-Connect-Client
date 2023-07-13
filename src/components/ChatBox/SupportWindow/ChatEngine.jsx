import React, { useState, useEffect } from "react";
import { ChatEngine, ChatFeed, ChatSocket } from "react-chat-engine";
import { styles } from "../SupportEngine/styles";

const Chat = (props) => {
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (props.visible && props.chat) { // Add check for chat object
      setTimeout(() => {
        setShowChat(true);
      }, 500);
    }
  }, [props.visible, props.chat]); // Add props.visible and props.chat as dependencies


  return (
    <div
      className="transition-5 "
      style={{
        height: props.visible ? "100%" : "0%",
        zIndex: props.visible ? "100%" : "0%",
        width: "100%",
        backgroundColor: "white",
      }}
    >
      {showChat && props.chat && ( // Add check for chat object

        <ChatEngine
         projectID={process.env.REACT_APP_CE_PROJECT_ID}
         userName={props.user.email}
         userSecret={props.user.email}
         height='calc(100vh -20px)'
       >
         <ChatSocket />
         <ChatFeed  />
       </ChatEngine>

      )}


    </div>
  );
};

export default Chat;
