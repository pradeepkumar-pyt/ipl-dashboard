// Write your code here
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchDetails

  return (
    <div className="latest-match-card-container">
      <div className="latest-match-details-main">
        <p className="competing-team-title">{competingTeam}</p>
        <p className="match-date">{date}</p>
        <p className="match-venue">{venue}</p>
        <p className="match-result">{result}</p>
      </div>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="competing-team-logo-desktop"
      />
      <div className="latest-match-details-additional">
        <p className="details-label">First Innings</p>
        <p className="details-value">{firstInnings}</p>
        <p className="details-label">Second Innings</p>
        <p className="details-value">{secondInnings}</p>
        <p className="details-label">Man Of The Match</p>
        <p className="details-value">{manOfTheMatch}</p>
        <p className="details-label">Umpires</p>
        <p className="details-value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
