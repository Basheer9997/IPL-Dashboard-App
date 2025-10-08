import {Component} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

class TeamCard extends Component {
  render() {
    const {iplCardDetails} = this.props
    const {id, name, teamImageUrl} = iplCardDetails
    return (
      <li className="ipl-card-item-container">
        <Link to={`/team-matches/${id}`} className="link-item">
          <img src={teamImageUrl} alt={name} className="team-image" />
          <p className="ipl-team-name">{name}</p>
        </Link>
      </li>
    )
  }
}

export default TeamCard
