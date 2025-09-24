import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function HomePage() {
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const result = await axios('/api/planets');
      setPlanets(result.data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h1>Solar System Explorer</h1>
      <ul>
        {planets.map(planet => (
          <li key={planet._id}>
            <Link to={`/planet/${planet._id}`}>{planet.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;