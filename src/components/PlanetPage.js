import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function PlanetPage() {
  const { id } = useParams();
  const [planet, setPlanet] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const result = await axios(`/api/planets/${id}`);
      setPlanet(result.data);
    }
    fetchData();
  }, [id]);

  if (!planet) return <div>Loading...</div>;

  return (
    <div>
      <h1>{planet.name}</h1>
      <p>{planet.detail}</p>
    </div>
  );
}

export default PlanetPage;