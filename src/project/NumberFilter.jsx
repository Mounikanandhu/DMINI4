import "./NumberFilter.css";

function NumberFilter() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const evenNumbers = numbers.filter((num) => num % 2 === 0);

  return (
    <div className="number-container">
      <h2>Even Numbers</h2>
      <ul>
        {evenNumbers.map((num) => (
          <li key={num} className="even-number">
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NumberFilter;
