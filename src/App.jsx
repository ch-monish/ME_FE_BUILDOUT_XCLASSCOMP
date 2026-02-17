import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    // Initializing state with count set to 0
    this.state = {
      count: 0
    };
  }

  // Method to handle Increment
  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  };

  // Method to handle Decrement
  handleDecrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1
    }));
  };

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'serif' }}>
        <h1>Counter App</h1>
        <p>Count: {this.state.count}</p>
        
        <button onClick={this.handleIncrement}>
          Increment
        </button>
        
        <button onClick={this.handleDecrement} style={{ marginLeft: '5px' }}>
          Decrement
        </button>
      </div>
    );
  }
}

export default App;