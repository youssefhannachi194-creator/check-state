import React, { Component } from 'react'
import { Button, Card } from 'react-bootstrap';

export default class Profile extends Component {
  constructor(props) {
    super(props)
    this.state = {
      person: {
        fullName: "Nomad",
        bio: "full stack developer",
        imagesrc:
          "https://img.freepik.com/free-photo/smiling-redhead-man-with-laptop-looking-camera-cafe_1163-5162.jpg?semt=ais_hybrid&w=740&q=80",
          profession :"software engineer",
      },
      duration : 0,
    };
  }
componentDidMount() {
  setInterval(() =>{
    this.setState({duration: this.state.duration +1})
  },1000  )
}
    render() {
        const { fullName, bio, imagesrc, profession } = this.state.person;
    return (
      <div>
        <Card style={{ width: "18rem", display: "block", margin: "2rem auto" }}>
          <Card.Img variant="top" src={imagesrc} />
          <Card.Body>
            <Card.Title>{fullName}</Card.Title>
            <Card.Text>
              {profession} - {bio}
            </Card.Text>
            <Card.Text className="text-center">
              <b>{this.state.duration} sec...</b>
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
      </div>
    );
  }
}
