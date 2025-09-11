import "../../styles/dashboard.css"

const QuckActions = () => {
    return (
        <div className='quick-actions'>
            <a href="/add-deck">
                <i class="fa-solid fa-plus"></i>
                <span>Add</span>
            </a>
            <a href="/decks">
                Start Learing
            </a>
        </div>
    )
}

export default QuckActions