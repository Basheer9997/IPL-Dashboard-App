import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import TeamCard from '../TeamCard'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import './index.css'

class Home extends Component {
  state = {iplCardDataList: [], isLoading: true}

  componentDidMount() {
    this.getIplCardDetails()
  }

  getIplCardDetails = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const iplCardData = await response.json()
    console.log(iplCardData)
    const updatedIplCardData = iplCardData.teams.map(eachCard => ({
      id: eachCard.id,
      name: eachCard.name,
      teamImageUrl: eachCard.team_image_url,
    }))

    this.setState({iplCardDataList: updatedIplCardData, isLoading: false})
  }

  renderIplCardDetails = () => {
    const {iplCardDataList} = this.state
    return (
      <ul className="ipl-card-list">
        {iplCardDataList.map(eachCardItem => (
          <TeamCard key={eachCardItem.id} iplCardDetails={eachCardItem} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <Link to="/" className="home-container-link-route">
        <div className="app-container">
          <div className="ipl-container">
            <div className="logo-ipl-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
                alt="ipl logo"
                className="ipl-logo"
              />
              <h1 className="ipl-heading">IPL Dashboard</h1>
            </div>
            {isLoading ? (
              <div data-testid="loader">
                <Loader type="Oval" color="#ffffff" height={50} width={50} />
              </div>
            ) : (
              this.renderIplCardDetails()
            )}
          </div>
        </div>
      </Link>
    )
  }
}

export default Home
