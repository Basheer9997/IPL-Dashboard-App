import {Component} from 'react'
import './index.css'

class MatchCard extends Component {
  render() {
    const {recentMatchDetails} = this.props
    const {
      competingTeam,
      competingTeamLogo,
      matchStatus,
      result,
    } = recentMatchDetails
    const winOrLose = matchStatus === 'Won' ? 'win' : 'lose'
    return (
      <li className="recent-match-container">
        <img
          src={competingTeamLogo}
          alt={`competing team ${competingTeam}`}
          className="competing-team-logo"
        />
        <p className="competing-team-name">{competingTeam}</p>
        <p className="match-result">{result}</p>
        <p className={`match-status ${winOrLose}`}>{matchStatus}</p>
      </li>
    )
  }
}

export default MatchCard
