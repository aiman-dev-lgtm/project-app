import React from 'react'

function Child(props) {
    console.log("child render horaha hai");
    return (
        <div>
            <h2>Im Child</h2>
            <span>{props.grt}</span>
        </div>
    )
}

export default React.memo(Child)