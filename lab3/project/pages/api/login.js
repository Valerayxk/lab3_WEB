import fs from 'fs';

export default (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Метод не разрешен' });
  }

  try {
    const { email, password } = req.body;
    
    let users = [];
    try {
      const fileContent = fs.readFileSync('public/users.json');
      users = JSON.parse(fileContent);
    } catch (e) {
      return res.status(404).json({ message: 'Файл пользователей не найден' });
    }
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return res.status(401).json({ message: 'Неверный email или пароль' });
    }

    res.status(200).json({
      message: 'Вход выполнен успешно',
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Ошибка при входе:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};