import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { DeckContext } from '../contexts/DeckContext'
import StudyModes from '../components/Decks/LearningModes'

const SingleDeck = () => {
    const { id } = useParams()
    const { singleDeck, getSingleDeck } = useContext(DeckContext)
    useEffect(() => {
        if (id) {
            getSingleDeck(id)
        }
    }, [id])

    return (
        <div>
            <div style={{
                margin: "auto",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
            }}>
                <h3 style={{ textAlign: "center" }}>{singleDeck?.name}</h3>
                <span>{singleDeck?.flashCards?.length} cards</span>
            </div>

            <StudyModes />
        </div>
    )
}

export default SingleDeck