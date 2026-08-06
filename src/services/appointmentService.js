const APPOINTMENTS_URL =
  'https://6a7402e715e0453fe1b44dc3.mockapi.io/api/medicare/appointments';

/**
 * Create Appointment
 */
export const createAppointment = async appointment => {
  const response = await fetch(APPOINTMENTS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(appointment),
  });

  if (!response.ok) {
    throw new Error('Failed to create appointment');
  }

  return await response.json();
};

/**
 * Get All Appointments
 */
export const getAppointments = async () => {
  const response = await fetch(APPOINTMENTS_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch appointments');
  }

  return await response.json();
};

/**
 * Cancel Appointment
 */
export const cancelAppointment = async (appointmentId, appointment) => {
  const response = await fetch(`${APPOINTMENTS_URL}/${appointmentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...appointment,
      isCancelled: true,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to cancel appointment');
  }

  return await response.json();
};

/**
 * Delete Appointment
 */
export const deleteAppointment = async appointmentId => {
  const response = await fetch(`${APPOINTMENTS_URL}/${appointmentId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete appointment');
  }

  return appointmentId;
};
