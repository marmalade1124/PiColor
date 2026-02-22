import ColorThief from 'colorthief';

export const extractColorFromImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    
    img.onload = () => {
      try {
        const colorThief = new ColorThief();
        // Returns array of [r, g, b]
        const color = colorThief.getColor(img, 10);
        
        const hex = rgbToHex(color[0], color[1], color[2]);
        URL.revokeObjectURL(objectUrl);
        resolve(hex);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    
    img.src = objectUrl;
  });
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};
