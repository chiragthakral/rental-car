import React, { useState } from 'react'

function Slice() {
    const arr = ['mohan', 'sohan', 'rohan', 'ankit', 'sonu', 'rohit', 'ronak', 'rajesh', 'ram'];
    let [num, setNum] = useState(3);
    let [show, setShow] = useState(true);

    const more = () => {
        setNum(prevNum => {
            const newNum = prevNum + arr.length;
            // const newNum = prevNum + 3;
            if (newNum >= arr.length) {
                setShow(false); // Hide the button when we've reached the end of the array
            }
            return newNum;
        });
    }

    return (
        <div>
            {arr.slice(0, num).map((item, index) => {
                return (
                    <h1 key={index}>
                        {item}
                    </h1>
                );
            })}

            {show && <button style={{ backgroundColor: "red" }} onClick={more}>more</button>}
        </div>
    );
}

export default Slice;
