import Config from 'react-native-config';

const USERS_URL = `${Config.BASE_URL}/users`;

/**
 * Create Appointment
 */
export const createAppointment = async (userId, appointment) => {
  try {
    // Get user
    const userResponse = await fetch(`${USERS_URL}/${userId}`);

    if (!userResponse.ok) {
      throw new Error('Failed to fetch user');
    }

    const user = await userResponse.json();

    // Add appointment
    const updatedUser = {
      ...user,
      appointments: [...(user.appointments || []), appointment],
    };

    // Update user
    const response = await fetch(`${USERS_URL}/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    });

    if (!response.ok) {
      throw new Error('Failed to create appointment');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

/**
 * Get Appointments
 */
export const getAppointments = async userId => {
  try {
    const response = await fetch(`${USERS_URL}/${userId}`);

    if (!response.ok) {
      throw new Error('Failed to fetch appointments');
    }

    const user = await response.json();

    return user.appointments || [];
  } catch (error) {
    throw error;
  }
};

/**
 * Cancel Appointment
 */
export const cancelAppointment = async (userId, appointmentId) => {
  try {
    const userResponse = await fetch(`${USERS_URL}/${userId}`);

    if (!userResponse.ok) {
      throw new Error('Failed to fetch user');
    }

    const user = await userResponse.json();

    const updatedAppointments = (user.appointments || []).map(item =>
      item.id === appointmentId
        ? {
            ...item,
            isCancelled: true,
          }
        : item,
    );

    const updatedUser = {
      ...user,
      appointments: updatedAppointments,
    };

    const response = await fetch(`${USERS_URL}/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    });

    if (!response.ok) {
      throw new Error('Failed to cancel appointment');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Appointment
 */
export const deleteAppointment = async (userId, appointmentId) => {
  try {
    const userResponse = await fetch(`${USERS_URL}/${userId}`);

    if (!userResponse.ok) {
      throw new Error('Failed to fetch user');
    }

    const user = await userResponse.json();

    const updatedAppointments = (user.appointments || []).filter(
      item => item.id !== appointmentId,
    );

    const updatedUser = {
      ...user,
      appointments: updatedAppointments,
    };

    const response = await fetch(`${USERS_URL}/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    });

    if (!response.ok) {
      throw new Error('Failed to delete appointment');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};
