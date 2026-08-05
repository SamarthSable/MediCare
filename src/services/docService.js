import Config from 'react-native-config';

export const getDoctors = async () => {
  const response = await fetch(`${Config.BASE_URL}/doctors`);

  if (!response.ok) {
    throw new Error('Failed to fetch doctors');
  }

  return await response.json();
};

export const toggleFavorite = async doctor => {
  const response = await fetch(`${Config.BASE_URL}/doctors/${doctor.id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      isFav: !doctor.isFav,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to update favorite');
  }

  return await response.json();
};
