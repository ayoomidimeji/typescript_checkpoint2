import React, { Component } from 'react';

// 1. Define the interface for the component's State
// The state only holds the 'count', which is a number.
interface CounterState {
  count: number;
}

// 2. Define the interface for the component's Props
// The component takes no props, so we define an empty interface.
interface CounterProps {
  // We could add props here if needed, e.g., initialCount: number;
}

/**
 * A class component that implements a simple counter.
 *
 * It uses the generic form: Component<Props, State>.
 */
class Counter extends Component<CounterProps, CounterState> {
  // Initialize state with type-safe properties
  state: CounterState = {
    count: 0
  };

  /**
   * Increments the count in the state.
   */
  increment = (): void => {
    // The setState function is now type-checked against CounterState
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      // Added Tailwind for a modern, centered look
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-xs text-center">
          
          <h1 className="text-2xl font-bold mb-4 text-gray-800">Class Counter (TSX)</h1>
          
          <p className="text-4xl font-mono mb-6 text-indigo-600">
            Count: {this.state.count}
          </p>
          
          <button 
            onClick={this.increment} 
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md transform hover:scale-[1.02]"
          >
            Increment
          </button>
        </div>
      </div>
    );
  }
}

export default Counter;