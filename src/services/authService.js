const USERS_KEY = 'lifedev_users';
const CURRENT_USER_KEY = 'lifedev_current_user';

// Obtener todos los usuarios registrados
export const getUsers = () => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error loading users:', error);
    return [];
  }
};

// Guardar usuarios
const saveUsers = (users) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users:', error);
  }
};

// Registrar un nuevo usuario
export const registerUser = (username, email, password) => {
  const users = getUsers();

  // Validar que no exista el usuario o email
  const userExists = users.find(
    u => u.username === username || u.email === email
  );

  if (userExists) {
    return {
      success: false,
      message: 'El usuario o email ya está registrado'
    };
  }

  // Validar contraseña
  if (password.length < 6) {
    return {
      success: false,
      message: 'La contraseña debe tener al menos 6 caracteres'
    };
  }

  // Crear nuevo usuario
  const newUser = {
    id: Date.now().toString(),
    username,
    email,
    password, // En producción, esto debería estar encriptado
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  return {
    success: true,
    message: 'Usuario registrado exitosamente',
    user: { id: newUser.id, username: newUser.username, email: newUser.email }
  };
};

// Iniciar sesión
export const loginUser = (username, password) => {
  const users = getUsers();

  const user = users.find(
    u => (u.username === username || u.email === username) && u.password === password
  );

  if (!user) {
    return {
      success: false,
      message: 'Usuario o contraseña incorrectos'
    };
  }

  // Guardar sesión actual
  const userSession = {
    id: user.id,
    username: user.username,
    email: user.email
  };

  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));
  } catch (error) {
    console.error('Error saving session:', error);
  }

  return {
    success: true,
    message: 'Sesión iniciada correctamente',
    user: userSession
  };
};

// Cerrar sesión
export const logoutUser = () => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
    return { success: true, message: 'Sesión cerrada' };
  } catch (error) {
    console.error('Error logging out:', error);
    return { success: false, message: 'Error al cerrar sesión' };
  }
};

// Obtener usuario actual
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

// Verificar si hay sesión activa
export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};
