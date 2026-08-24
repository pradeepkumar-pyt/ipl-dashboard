// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeamLogo, competingTeam, result, matchStatus} = matchDetails
  const statusClassName = matchStatus === 'Won' ? 'match-won' : 'match-lost'

  return (
    <li className="recent-match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="recent-match-logo"
      />
      <p className="recent-match-team-name">{competingTeam}</p>
      <p className="recent-match-result">{result}</p>
      <p className={`recent-match-status ${statusClassName}`}>{matchStatus}</p>
    </li>
  )
}
export default MatchCard
