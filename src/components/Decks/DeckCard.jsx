
const DeckCard = ({ title, id, cardsCount }) => {
    return (
        <a style={{
            background: "#eee",
            padding: ".8px 1rem",
            borderRadius: "8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            textDecoration: "none"
        }}
            href={`/decks/${id}`}
        >
            <div>
                <p style={{ lineHeight: 0, color: "black" }}>{title}</p>
                <span style={{ color: "#999" }}>{cardsCount} cards</span>
            </div>
            <i class="fa-solid fa-chevron-right" style={{ color: "#999" }}></i>

        </a>
    )
}

export default DeckCard