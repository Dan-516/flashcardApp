import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const DeckContext = createContext()
const DeckProvider = ({ children }) => {
    const baseUrl = import.meta.env.VITE_BASE_URL
    const [myDecks, setMyDecks] = useState([])
    const [singleDeck, setSingleDeck] = useState({})
    const navigate = useNavigate()

    // get my decks
    const getMyDecks = async () => {
        try {
            const res = await fetch(`${baseUrl}/decks`, {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            const data = await res.json()
            setMyDecks(data.decks)
        } catch (error) {
            console.log(error)
        }
    }

    // add deck

    // get single deck
    const getSingleDeck = async (id) => {
        try {
            const res = await fetch(`${baseUrl}/decks/${id}`, {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            const data = await res.json()
            setSingleDeck(data.deck)
        } catch (error) {
            console.log(error)
        }
    }

    // generate quiz

    // delete deck

    const value = { myDecks, singleDeck, getMyDecks, getSingleDeck }

    return <DeckContext.Provider value={value}>{children}</DeckContext.Provider>
}


export default DeckProvider