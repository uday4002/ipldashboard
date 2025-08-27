// Write your code here
import './index.css'
import {Component} from 'react'
import TeamCard from '../TeamCard'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

class Home extends Component {
  state = {iplInfo: [], isLoading: true}

  componentDidMount = () => {
    this.getIplInfo()
  }

  getIplInfo = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const {teams} = data
    const updatedData = teams.map(eachItem => ({
      id: eachItem.id,
      name: eachItem.name,
      teamImageUrl: eachItem.team_image_url,
    }))
    this.setState({iplInfo: updatedData, isLoading: false})
  }

  render() {
    const {iplInfo, isLoading} = this.state
    return (
      <div className="ipl-dashboard-container">
        <div className="heading-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="ipl-logo"
          />
          <h1 className="ipl-heading">IPL Dashboard</h1>
        </div>
        {isLoading ? (
          <div className="spinner">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <ul className="list-container">
            {iplInfo.map(eachItem => (
              <TeamCard key={eachItem.id} cardInfo={eachItem} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default Home
