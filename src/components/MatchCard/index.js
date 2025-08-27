// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchCardDetails} = props
  const updatedData = {
    competingTeam: matchCardDetails.competing_team,
    competingTeamLogo: matchCardDetails.competing_team_logo,
    date: matchCardDetails.date,
    firstInnings: matchCardDetails.first_innings,
    manOfTheMatch: matchCardDetails.man_of_the_match,
    matchStatus: matchCardDetails.match_status,
    result: matchCardDetails.result,
    secondInnings: matchCardDetails.second_innings,
    umpires: matchCardDetails.umpires,
    venue: matchCardDetails.venue,
  }
  const {competingTeam, competingTeamLogo, result, matchStatus} = updatedData
  const statusClassName = matchStatus === 'Won' ? 'status-won' : 'status-lost'
  return (
    <li className="match-card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-card-logo"
      />
      <p className="match-card-team-name">{competingTeam}</p>
      <p className="match-card-result">{result}</p>
      <p className={statusClassName}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
