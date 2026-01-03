import React, { useCallback, useEffect, useRef, useState } from 'react'

function Project() {
    const [length, setlength] = useState(6)
    const [number, setnumber] = useState(false)
    const [charc, setcharc] = useState(false)
    const [paswrd, setpaswrd] = useState("")

    //use refrence for copy
    let copy = useRef(null);

    const paswrdGenrtor = useCallback(() => {
        let pass = "";
        let string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (number) string += "0123456789";
        if (charc) string += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

        for (let i = 0; i < length; i++) {
            let rndm = Math.floor(Math.random() * string.length + 1);
            pass += string.charAt(rndm);
        }
        setpaswrd(pass);
    }, [length, number, charc, setpaswrd]);



    useEffect(() => {
        paswrdGenrtor()
    }, [paswrdGenrtor]);

    let copypass = useCallback(() => {
        copy.current.select();
        window.navigator.clipboard.writeText(paswrd);
    }, [paswrd]);


    return (
        <div className='main'>
            <div>
                <input type="text" value={paswrd} readOnly ref={copy} className='paswrd-input' />
                <button onClick={copypass}>Copy</button>
            </div>
            <div>
                <div>
                    <input type="range" min={6} max={100} value={length} onChange={(e) => setlength(e.target.value)} className='paswrd-range' />
                    <label>Length : {length}</label>
                </div>
                <input type="checkbox" defaultChecked={number} onChange={() => setnumber((e) => !e)} className='chkbox' />
                <label className='chkbox'> Number :</label>
                <input type="checkbox" defaultChecked={charc} onChange={() => setcharc((e) => !e)} className='chkbox' />
                <label className='chkbox'> Special Character</label>
            </div>

        </div>
    )
}

export default Project