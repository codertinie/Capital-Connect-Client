import MuidataTable from "./MuidataTable";
import "./Admin.css";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";

const Admin = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // 3 seconds delay
    return () => clearTimeout(timerId);
  }, []);

  return (
    <>
      {isLoading ? (
        <div className="loading">
          <img src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png" alt="Loading..." />
        </div>
      ) : (
        <div>
          <Navbar />
          {/* <div className="time">{currentTime}</div> */}
          <MuidataTable />
        </div>
      )}
    </>
  );
};

export default Admin;
