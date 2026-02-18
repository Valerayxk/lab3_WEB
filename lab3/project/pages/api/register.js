import fs from 'fs';

export default (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Метод не разрешен' });
  }

  try {
    const { firstName, lastName, email, password } = req.body;
    
    let users = [];
    try {
      const fileContent = fs.readFileSync('public/users.json');
      users = JSON.parse(fileContent);
    } catch (e) {

    }

    const userExists = users.some(user => user.email === email);
    if (userExists) {
      return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
    }

    const newUser = {
      id: Date.now(),
      firstName,
      lastName,
      email,
      password 
    };
    
    users.push(newUser);
    fs.writeFileSync('public/users.json', JSON.stringify(users, null, 2));
    
    res.status(201).json({ 
      message: 'Регистрация успешна',
      user: {
        id: newUser.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error('Ошибка при регистрации:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};