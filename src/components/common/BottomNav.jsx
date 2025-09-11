import React from 'react'

const BottomNav = () => {
    return (
        <div className='bottom-nav' style={{
            position: "fixed",
            left: "50%",
            bottom: "15vh",
            background: "white",
            borderTop: "1px groove #333",
            width: "100%",
            padding: "1rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr"

        }}>
            <a style={{
                display: "block",
                textAlign: "center",
                textDecoration: "none"
            }} href="/">Home</a>
            <a style={{
                display: "block",
                textAlign: "center",
                textDecoration: "none"
            }} href="/decks">Deck</a>
            <a style={{
                display: "block",
                textAlign: "center",
                textDecoration: "none"
            }} href="#">Profile</a>
        </div>
    )
}

export default BottomNav