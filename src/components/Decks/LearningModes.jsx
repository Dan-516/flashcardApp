import { useParams } from "react-router-dom"
import "../../styles/dashboard.css"

const LearningModes = () => {
    const { id } = useParams()
    return (
        <div className='quick-actions'>
            <a href={`/decks/${id}/study`}>
                <i class="fa-solid fa-book"></i>
                <span>Study Mode</span>
            </a>
            <a href={`/decks/${id}/quiz`}>
                <i class="fa-solid fa-brain"></i>
                <span>Quiz Mode</span>
            </a>
        </div>
    )
}

export default LearningModes