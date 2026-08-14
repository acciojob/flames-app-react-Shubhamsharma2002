import React, { Component } from "react";
import "../styles/App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name1: "",
      name2: "",
      relationship: "",
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.calculateRelationship = this.calculateRelationship.bind(this);
    this.handleClear = this.handleClear.bind(this);
  }

  handleInputChange(event) {
    const { name, value } = event.target;
    this.setState({
      [name]: value,
    });
  }

  calculateRelationship() {
    const { name1, name2 } = this.state;

    // Blank / empty string check
    if (!name1.trim() || !name2.trim()) {
      this.setState({ relationship: "Please Enter valid input" });
      return;
    }

    let arr1 = name1.split("");
    let arr2 = name2.split("");

    // Remove common characters (case-sensitive)
    for (let i = 0; i < arr1.length; i++) {
      const char = arr1[i];
      const matchIndex = arr2.indexOf(char);

      if (matchIndex !== -1) {
        // Remove the matched character from both arrays
        arr1.splice(i, 1);
        arr2.splice(matchIndex, 1);
        i--; // Adjust index after splice
      }
    }

    // Remaining character count modulo 6
    const totalRemaining = arr1.length + arr2.length;
    const remainder = totalRemaining % 6;

    const relationshipMap = {
      1: "Friends",
      2: "Love",
      3: "Affection",
      4: "Marriage",
      5: "Enemy",
      0: "Siblings",
    };

    this.setState({
      relationship: relationshipMap[remainder],
    });
  }

  handleClear() {
    this.setState({
      name1: "",
      name2: "",
      relationship: "",
    });
  }

  render() {
    const { name1, name2, relationship } = this.state;

    return (
      <div id="main">
        {/* Do not remove the main div */}
        <input
          type="text"
          name="name1"
          data-testid="input1"
          placeholder="Enter first name"
          value={name1}
          onChange={this.handleInputChange}
        />
        <input
          type="text"
          name="name2"
          data-testid="input2"
          placeholder="Enter second name"
          value={name2}
          onChange={this.handleInputChange}
        />

        <button
          name="calculate_relationship"
          data-testid="calculate_relationship"
          onClick={this.calculateRelationship}
        >
          Calculate Relationship Future
        </button>

        <button
          name="clear"
          data-testid="clear"
          onClick={this.handleClear}
        >
          Clear
        </button>

        <h3 data-testid="answer">{relationship}</h3>
      </div>
    );
  }
}

export default App;