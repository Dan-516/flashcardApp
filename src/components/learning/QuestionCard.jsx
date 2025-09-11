import React, { useEffect } from 'react'

const QuestionCard = ({ question, current, next, num }) => {
    useEffect(() => {
        console.log(current)
    }), []
    return (
        <div style={{
            border: "1px solid",
            background: "white",
            height: "230px",
            minWidth: "200px",
            width: "200px",
            padding: "1rem",
            margin: 'auto',
            position: next ? "absolute" : "static",
            left: next ? "50%" : "none",
            translate: next ? "-50%" : "none",
            zIndex: next ? -1 : 1,
            rotate: next ? "-5deg" : "none",
            display: current || next ? "flex" : "none",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "1rem",
            borderRadius: '8px'
        }}>
            <i class="fa-solid fa-question" style={{ fontSize: "4rem" }}></i>
            <span>{question}</span>
            <span>{num}</span>
        </div>
    )
}

export default QuestionCard