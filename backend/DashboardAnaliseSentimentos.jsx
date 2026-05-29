import { useEffect, useState } from 'react';

export default function DashboardAnaliseSentimentos() {

  const [dados, setDados] = useState([]);

  useEffect(() => {

    fetch('http://localhost:3001/mensagens')
      .then(response => response.json())
      .then(data => {
        setDados(data);
      });

  }, [])};