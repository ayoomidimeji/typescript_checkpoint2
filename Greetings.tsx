import React from 'react';

// 1. Define the interface for the component's props
interface GreetingProps {
  /** The name of the person to greet. */
  name: string;
}

/**
 * A functional component that displays a greeting message.
 * We use React.FC (Functional Component) and pass the GreetingProps interface
 * to explicitly define the expected types for the props.
 * * @param {GreetingProps} props - The component properties.
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => { 
  return (
    <div className="p-4 text-center bg-blue-500 text-white rounded-lg shadow-lg max-w-sm mx-auto my-8 font-inter">
      <h1 className="text-xl font-semibold">Hello, {name}!</h1>
    </div>
  );
};

export default Greeting;