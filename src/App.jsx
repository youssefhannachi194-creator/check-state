import React, { Component } from 'react'
import NavBar from './components/NavBar';
import { Button } from 'react-bootstrap';
import Profile from './components/Profile';

export default class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      showProfile: true
    }
  }
  render() {
    return (
      <div>
        <NavBar />
        <Button onClick={()=> this.setstate({showProfile: !this.state.showProfile})} className="d-block mx-auto my-2" variant="dark">
          show/hide
        </Button>
        {this.state.showProfile && <Profile />}
      </div>
    );
  }
}
