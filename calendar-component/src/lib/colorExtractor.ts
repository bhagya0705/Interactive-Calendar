export function extractColorsFromImage(imageUrl: string): Promise<{
  primary: string;
  secondary: string;
  accent: string;
}> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        resolve({ primary: "#3b82f6", secondary: "#8b5cf6", accent: "#ec4899" });
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const colors = getColorPalette(imageData);

      resolve({
        primary: colors[0] || "#3b82f6",
        secondary: colors[1] || "#8b5cf6",
        accent: colors[2] || "#ec4899",
      });
    };

    img.onerror = () => {
      resolve({ primary: "#3b82f6", secondary: "#8b5cf6", accent: "#ec4899" });
    };

    img.src = imageUrl;
  });
}

function getColorPalette(imageData: ImageData): string[] {
  const colorCounts: { [key: string]: number } = {};
  const data = imageData.data;

  // Sample every 10th pixel for performance
  for (let i = 0; i < data.length; i += 40) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    // Skip transparent and very light/dark pixels
    if (a < 125 || (r > 240 && g > 240 && b > 240) || (r < 15 && g < 15 && b < 15)) {
      continue;
    }

    // Bucket colors to reduce variations
    const bucketedR = Math.round(r / 32) * 32;
    const bucketedG = Math.round(g / 32) * 32;
    const bucketedB = Math.round(b / 32) * 32;

    const color = `rgb(${bucketedR}, ${bucketedG}, ${bucketedB})`;
    colorCounts[color] = (colorCounts[color] || 0) + 1;
  }

  // Sort colors by frequency
  const sortedColors = Object.entries(colorCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([color]) => color)
    .slice(0, 5);

  // Convert to hex
  return sortedColors.map(rgbToHex);
}

function rgbToHex(rgb: string): string {
  const match = rgb.match(/\d+/g);
  if (!match) return "#3b82f6";

  const [r, g, b] = match.map(Number);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
