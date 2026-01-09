import React, { useEffect, useState } from 'react'
import { List } from './List';



export const FieldSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Search:', searchTerm);
    setSearchTerm(e.target.value);
    // Add your search logic here
    let searchFilter = data.filter(item => item.title.includes(searchTerm));
    console.log(searchFilter);

    setFilteredData(searchFilter);
  };

  useEffect(() => {
      const fetchData = async () => {
        try {
          setLoading(true);
          const response = await fetch('https://jsonplaceholder.typicode.com/todos'); // Replace with your API URL
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const result = await response.json();
          setData(result);
          setError(null);
        } catch (err) {
          setError(err.message);
          setData([]);
        } finally {
          setLoading(false);
        }
      };
  
      fetchData();
    }, []);
  
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleChange}
        />
        <button type="submit">Search</button>
      </form>

      <List data={filteredData} loading={loading} error={error} />
    </div>
  )
}