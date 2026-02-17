import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    // Requirement 1: Initial State Verification
    this.state = {
      count: 0
    };
  }

  // Requirement 2 & 4: Increment Functionality
  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  };

  // Requirement 3, 5 & 7: Decrement Functionality (allowing negatives)
  handleDecrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1
    }));
  };

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
        <h1>Counter App</h1>
        
        {/* The test looks for the exact string "Count: X" */}
        <p>Count: {this.state.count}</p>
        
        <div className="button-container">
          {/* Requirement: Buttons must contain "Increment" and "Decrement" text */}
          <button onClick={this.handleIncrement}>
            Increment
          </button>
          
          <button onClick={this.handleDecrement} style={{ marginLeft: '10px' }}>
            Decrement
          </button>
        </div>
      </div>
    );
  }
}

export default App;