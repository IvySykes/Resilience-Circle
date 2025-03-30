<<<<<<< HEAD
function importAll() {
  const images = import.meta.glob("../avatars/*.{png,jpg,jpeg,svg}", { eager: true });
  return Object.values(images).map((img) => img.default || img);
}

const avatars = importAll();
export default avatars;
=======
import imageCompression from "browser-image-compression";

async function compressImage(imageUrl) {
  const response = await fetch(imageUrl);
  const blob = await response.blob();

  const compressedBlob = await imageCompression(blob, {
    maxSizeMB: 0.05, // Max 50KB per image
    maxWidthOrHeight: 128, // Resize to 128px max
    useWebWorker: true,
  });

  return URL.createObjectURL(compressedBlob);
}

async function importAll() {
  const images = import.meta.glob("../avatars/*.{png,jpg,jpeg,svg}", { eager: true });

  const imageUrls = Object.values(images).map((img) => img.default || img);
  
  // Compress all avatars before exporting
  const compressedAvatars = await Promise.all(imageUrls.map(compressImage));
  
  return compressedAvatars;
}

// Export avatars after compression
const avatars = await importAll();
export default avatars;
>>>>>>> fb2bce1 (Initial commit)
