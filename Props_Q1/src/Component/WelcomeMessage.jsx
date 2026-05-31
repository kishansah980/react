import React from 'react'

function WelcomeMessage(props){
    return(
        <>
        {
            props.language === "en"? <h3>Hello,{props.name}!</h3> : <h3>Hello, {props.name}!</h3>
        }
        </>
    )

}
export default WelcomeMessage