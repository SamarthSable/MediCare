import jwt from 'jsonwebtoken';
import Config from 'react-native-config';

export const generateToken = user => {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    Config.JWT_SECRET,
    {
      expiresIn: Config.TOKEN_EXPIRY,
    },
  );
};

export const verifyToken = token => {
  try {
    return jwt.verify(token, Config.JWT_SECRET);
  } catch (error) {
    return null;
  }
};

export const decodeToken = token => {
  return jwt.decode(token);
};
