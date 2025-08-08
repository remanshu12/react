import React from 'react'

const Navbar = (props) => {
    console.log(props);
    return (
        <div>
            <>

                hello this is a navbar {props.username}
            </>
        </div>
    )
}

export default Navbar
