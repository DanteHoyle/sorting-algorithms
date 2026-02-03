const shuffleData = (data: number[]) => {
  let currentIndex = data.length;

  while (currentIndex != 0) {
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [data[currentIndex], data[randomIndex]] = [data[randomIndex], data[currentIndex]];
  }

  return data;
};

export const generateData = (length: number): number[] => {
  const data = [];
  for (let i = 0; i < length; i++) {
    data.push(i + 1);
  }
  return shuffleData(data);
};
