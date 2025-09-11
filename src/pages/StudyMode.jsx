import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { DeckContext } from '../contexts/DeckContext'
import QuestionCard from '../components/learning/QuestionCard'

const StudyMode = () => {
    const { id } = useParams()
    const { getSingleDeck, singleDeck } = useContext(DeckContext)
    const [flashCards, setFlashCards] = useState([])
    const [current, setCurrent] = useState(0)
    const [answerRevealed, setAnsRevealed] = useState()

    useEffect(() => {
        getSingleDeck(id)
    }, [id])
    useEffect(() => {
        if (singleDeck) {
            setFlashCards(singleDeck.flashCards)
        }
    }, [singleDeck])

    const handleNextQuestion = (index) => {
        setCurrent(index)
    }

    const revealAns = (index) => {
        setAnsRevealed(index)
    }

    return (
        <div>
            <div style={{
                display: "flex",
                gap: "1rem",
                maxWidth: "95%"
            }}>
                {
                    flashCards?.map((card, index) => (
                        <QuestionCard key={index} num={index + 1} question={card.question} next={current + 1 === index} current={index == current} />
                    ))
                }
            </div>

            <div style={{
                marginTop: "2rem",
                display: "flex",
                justifyContent: "center"
            }}>
                {
                    answerRevealed !== current ? (
                        <button onClick={() => {
                            revealAns(current)
                        }}>Reveal Answer</button>
                    ) :
                        flashCards.length - 1 === current ? (
                            <button onClick={() => {
                                handleNextQuestion(current + 1)
                            }}>Go to Dashboard</button>
                        )
                            :
                            (
                                <button onClick={() => {
                                    handleNextQuestion(current + 1)
                                }}>Next Question</button>
                            )
                }
            </div>
        </div>
    )
}

export default StudyMode