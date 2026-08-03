export const toggleFavorite = async doctor => {
  const response = await fetch(
    `https://6a6193a2da10c59c18099bc0.mockapi.io/api/medicare/doctors/${doctor.id}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        isFav: !doctor.isFav,
      }),
    },
  );

  if (!response.ok) {
    throw new Error('Failed to update favorite');
  }

  return await response.json();
};
