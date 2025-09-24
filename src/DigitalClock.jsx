import React, { useEffect, useState } from 'react'

function DigitalClock() {
    const [time, setTime] = useState(new Date())

    useEffect(()=>{
        const intervalID = setInterval(
            ()=>{setTime(new Date())}, 1000) // this setTime every 1000ms or 1 second
        
        return () => {
            clearInterval(intervalID) //when unmount it doesnt run
        }

    })

    const formatTime = () => {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        //the default is military time 24:00:00 we want am pm

        const meridiem = hours<12?"AM":"PM";

        hours = hours % 12 || 12 ; // so the format is 07 and if 

        return(`${zeroFormat(hours)}:${zeroFormat(minutes)}:${zeroFormat(seconds)} ${meridiem}`)
    }

    const zeroFormat = (number) => {
        return(number<10 ? "0" : "") + number;
    }

  return (
    <div className="bg-gray-900 flex justify-center items-center h-[100vh]">
        <span className='text-white text-9xl'>{formatTime()}</span>
    </div>
  )
}

export default DigitalClock