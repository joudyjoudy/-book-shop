import React, { useState } from 'react';
import classes from './Books.module.css';
function BooksDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className={classes['dropdown']}>
      <button className={classes['dropdownBtn']} 
      onClick={() => setIsOpen(!isOpen)}>
        Books 
      </button>
      
      {isOpen && (
    <ul className={classes['dropdownMenu']}>
        <li><a href="/books/horror">Horror</a></li>
        <li><a href="/books/romantic">Romantic</a></li>
        <li><a href="/books/manga">Manga</a></li>
        <li><a href="/books/science">Science</a></li>
        <li><a href="/books/mystery">Mystery</a></li>
        <li><a href="/books/fantasy">Fantasy</a></li>
        <li><a href="/books/history">History</a></li>
        <li><a href="/books/adventure">Adventure</a></li>
    </ul>
      )}
    </li>
  );
}
export default BooksDropdown;