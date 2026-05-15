import React, { useState } from 'react';
import { FiSearch, FiMapPin } from 'react-icons/fi';

const SearchBar = ({ onSearch, onLocate }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
       onSearch(query.trim());
       setQuery('');
    }
  };

  return (
    <form className="search-form flex-between" onSubmit={handleSubmit} style={{gap:'0.5rem', background: 'var(--card-bg)', borderRadius: '99px', padding: '0.25rem', border: '1px solid var(--border-color)', backdropFilter:'blur(10px)'}}>
      <div style={{position: 'relative', flex: 1}}>
        <FiSearch className="search-icon" style={{left: '1rem'}} />
        <input 
          type="text" 
          placeholder="Search any city..." 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
          className="search-input" 
          style={{boxShadow:'none', border:'none', background:'transparent', paddingLeft: '2.5rem'}}
        />
      </div>
      <button type="button" onClick={onLocate} title="Use My Location" style={{
        background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '50%', width:'40px', height:'40px', display:'flex', justifyContent:'center', alignItems:'center', cursor:'pointer'
      }}>
        <FiMapPin />
      </button>
    </form>
  );
};

export default SearchBar;