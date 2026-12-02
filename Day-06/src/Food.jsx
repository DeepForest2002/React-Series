export default function Food({ foodItems }) {
  return (
    <ul>
      {foodItems.map((food, index) => (
        <li key={`${food}-${index}`}>{food}</li>
      ))}
    </ul>
  );
}
