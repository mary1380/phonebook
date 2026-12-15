export default function getColor(text) {
  const hash = [...text].reduce(
    (acc, char) => char.charCodeAt(0) + ((acc << 5) - acc),
    0,
  );
  return `hsl(${hash % 360}, 50%, 50%)`;
}
