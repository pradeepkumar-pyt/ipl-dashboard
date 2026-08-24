// Write your code here
import {Component} from 'react'
import {Link} from 'react-router-dom' // >>> ADDED (for Back button)
import Loader from 'react-loader-spinner'
import {PieChart, Pie, Cell, Legend, Tooltip} from 'recharts' // >>> ADDED
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {
    teamMatchesData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getFormattedData = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  })

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const fetchedData = await response.json()
    const formattedData = {
      teamBannerURL: fetchedData.team_banner_url,
      latestMatch: this.getFormattedData(fetchedData.latest_match_details),
      recentMatches: fetchedData.recent_matches.map(eachMatch =>
        this.getFormattedData(eachMatch),
      ),
    }
    this.setState({teamMatchesData: formattedData, isLoading: false})
  }

  // >>> ADDED: derive Won / Lost / Drawn counts from recentMatches
  getMatchStats = () => {
    const {teamMatchesData} = this.state
    const {recentMatches} = teamMatchesData

    const stats = {Won: 0, Lost: 0, Drawn: 0}

    recentMatches.forEach(match => {
      const {matchStatus} = match
      if (matchStatus === 'Won') {
        stats.Won += 1
      } else if (matchStatus === 'Lost') {
        stats.Lost += 1
      } else {
        stats.Drawn += 1
      }
    })

    return [
      {name: 'Won', value: stats.Won},
      {name: 'Lost', value: stats.Lost},
      {name: 'Drawn', value: stats.Drawn},
    ]
  }

  // >>> ADDED: pie chart section
  renderMatchStatsChart = () => {
    const pieData = this.getMatchStats()
    const COLORS = ['#12ba7b', '#ff0b37', '#ffdf00']

    return (
      <div className='chart-container'>
        <h1 className='chart-heading'>Match Stats</h1>
        <PieChart width={320} height={320}>
          <Pie
            cx='50%'
            cy='50%'
            data={pieData}
            startAngle={0}
            endAngle={360}
            innerRadius='40%'
            outerRadius='70%'
            dataKey='value'
          >
            {pieData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend
            iconType='circle'
            layout='horizontal'
            verticalAlign='bottom'
            align='center'
          />
          <Tooltip />
        </PieChart>
      </div>
    )
  }

  renderRecentMatchesList = () => {
    const {teamMatchesData} = this.state
    const {recentMatches} = teamMatchesData

    return (
      <ul className='recent-matches-list'>
        {recentMatches.map(recentMatch => (
          <MatchCard matchDetails={recentMatch} key={recentMatch.id} />
        ))}
      </ul>
    )
  }

  renderTeamMatches = () => {
    const {teamMatchesData} = this.state
    const {teamBannerURL, latestMatch} = teamMatchesData

    return (
      <>
        {/* >>> ADDED: Back button — navigates to Home route */}
        <Link to='/' className='back-button-link'>
          <button type='button' className='back-button'>
            Back
          </button>
        </Link>

        <img src={teamBannerURL} className='team-banner' alt='team banner' />
        <LatestMatch latestMatchDetails={latestMatch} />

        {/* >>> ADDED: Pie chart of Won/Lost/Drawn */}
        {this.renderMatchStatsChart()}

        {this.renderRecentMatchesList()}
      </>
    )
  }

  renderLoader = () => (
    <div testid='loader' className='loader-container'>
      <Loader type='Oval' color='#ffffff' height={50} />
    </div>
  )

  render() {
    const {isLoading} = this.state

    return (
      <div className='team-matches-container'>
        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
      </div>
    )
  }
}

export default TeamMatches
