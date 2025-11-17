import { FaClock } from "react-icons/fa";
import { useState, useEffect } from 'react';


const SimpleCounter = (props) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
    const intervaloId = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);                       

    return () => clearInterval(intervaloId);
  }, []);

    const digitoUnidades = count % 10;
    const digitoDecenas = Math.floor(count / 10) % 10;
    const digitoCientos = Math.floor(count / 100) % 10;
    const digitoMiles = Math.floor(count / 1000) % 10;

    return (<div>
        <div className="bigCounter">
            <div className="calendar">
                <FaClock />
            </div>
            <div className="uno">{digitoMiles}</div>
            <div className="dos">{digitoCientos}</div>
            <div className="tres">{digitoDecenas}</div>
            <div className="cuatro">{digitoUnidades}</div>
        </div>
    </div>)
};


export default SimpleCounter;