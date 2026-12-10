import React from 'react';
import './Home.css';

function Home() {

  const name = 'viji';
  const age = 21;
  const marks = [80, 90, 85];

  const user = {
    name: 'Vijayalakshmi'
  };

  return (
    <div className="home-container">

      <h1>Home Page</h1>

      <h1>{name}</h1>
      <h1>{age}</h1>
      <h1>{marks}</h1>
      <h1>{user.name}</h1>

      {name === 'viji1' ? (
        <p>hello {name}</p>
      ) : name === 'viji' ? (
        <p>{name}</p>
      ) : (
        <p>welcome</p>
      )}

      {marks.map((i, index) => (
        <p key={index}>{i}</p>
      ))}

    </div>
  );
}

export default Home;