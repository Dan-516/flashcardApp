import { useContext, useEffect } from "react"
import { authContext } from "../contexts/authContext"
import QuckActions from "../components/Dashboard/QuckActions"
import { DeckContext } from "../contexts/DeckContext"
import DeckCard from "../components/Decks/DeckCard"


const Dashboard = () => {
    const { getMyProfile, user } = useContext(authContext)
    const { getMyDecks, myDecks } = useContext(DeckContext)
    useEffect(() => {
        getMyProfile()
        getMyDecks()

    }, [])
    console.log(myDecks)
    return (
        <div style={{
            paddingBottom: '3rem',
            display: "flex",
            flexDirection: "column",
            gap: "1rem"
        }}>
            {/* greet user */}
            <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px"
            }}>
                <div style={{
                    border: "green 1px solid",
                    background: "#eee",
                    height: "40px",
                    width: "40px",
                    borderRadius: "50%"
                }}>

                </div>
                <div>
                    <p style={{ lineHeight: 0 }}>Hello, {user?.name || "Guest"}</p>
                    <span style={{ background: user?.isVerified ? 'green' : "yellow", padding: ".2rem .5rem", fontSize: "10px", borderRadius: "30px" }}>{user?.isVerified ? "Verified" : "unverified"}</span>
                </div>
            </div>
            {/* quick actions */}
            <QuckActions />
            {/* recent deck */}
            <div style={{
                margin: "1rem 0",
                display: "flex",
                flexDirection: "column",
                gap: "1rem"
            }}>
                {
                    myDecks?.slice(0, 3).reverse().map((deck, index) => (
                        <DeckCard title={deck.name} cardsCount={deck.flashCards.length} id={deck._id} key={index} />
                    ))
                }
            </div>


            {/*  */}
        </div>
    )
}

export default Dashboard