export const parseCoords = (coordsString: string): Record<string, number> => {
  const separatedCoords = coordsString.split(' ');
  return separatedCoords.reduce(
    (acc, coord) => {
      const [key, value] = coord.split('=');
      acc[key.toLocaleLowerCase()] = parseFloat(value);
      return acc;
    },
    {} as Record<string, number>,
  );
};

export const parseTimeToMs = (timeString: string): number => {
  const parts = timeString.split(':');
  if (parts.length !== 3) return 0;

  const minutes = parseInt(parts[0], 10) || 0;
  const seconds = parseInt(parts[1], 10) || 0;
  const milliseconds = parseInt(parts[2], 10) || 0;

  return minutes * 60 * 1000 + seconds * 1000 + milliseconds;
};

export const msTimeToExperimentTime = (milliseconds: number): string => {
  const totalMs = Math.floor(milliseconds);
  const minutes = Math.floor(totalMs / 60000);
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;

  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(3, '0')}`;
};
