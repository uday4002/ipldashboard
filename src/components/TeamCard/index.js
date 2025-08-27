// Write your code here
import './index.css'
import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {cardInfo} = props
  return (
    <Link to={`/team-matches/${cardInfo.id}`} className="link-item">
      <li className="ipl-team-card-container">
        <img
          src={cardInfo.teamImageUrl}
          alt={cardInfo.name}
          className="ipl-team-card-image"
        />
        <p className="ipl-team-card-name">{cardInfo.name}</p>
      </li>
    </Link>
  )
}

export default TeamCard
