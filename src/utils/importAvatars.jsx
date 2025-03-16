function importAll() {
  const images = import.meta.glob("../avatars/*.{png,jpg,jpeg,svg}", { eager: true });
  return Object.values(images).map((img) => img.default || img);
}

const avatars = importAll();
export default avatars;
