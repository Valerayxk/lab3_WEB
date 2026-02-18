import AwesomeSlider from 'react-awesome-slider';
import 'react-awesome-slider/dist/styles.css';
import React from 'react';
import Modal from 'react-modal';
import Head from 'next/head';

Modal.setAppElement('#__next');

export default function Home() {
  const [loginModalIsOpen, setLoginModalIsOpen] = React.useState(false);
  const [registerModalIsOpen, setRegisterModalIsOpen] = React.useState(false);
  const [user, setUser] = React.useState(null);

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const [regFirstName, setRegFirstName] = React.useState('');
  const [regLastName, setRegLastName] = React.useState('');
  const [regEmail, setRegEmail] = React.useState('');
  const [regPassword, setRegPassword] = React.useState('');

  const [animals, setAnimals] = React.useState([]);

  React.useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  React.useEffect(() => {
    fetch('/animals.json')
      .then(response => response.json())
      .then(data => setAnimals(data))
      .catch(error => console.error('Ошибка загрузки:', error));
  }, []);

  const openLoginModal = () => {
    setLoginModalIsOpen(true);
  };

  const closeLoginModal = () => {
    setLoginModalIsOpen(false);
    setEmail('');
    setPassword('');
  };

  const openRegisterModal = () => {
    setRegisterModalIsOpen(true);
  };

  const closeRegisterModal = () => {
    setRegisterModalIsOpen(false);
    setRegFirstName('');
    setRegLastName('');
    setRegEmail('');
    setRegPassword('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        alert(`Добро пожаловать, ${data.user.firstName}!`);
        closeLoginModal();
      } else {
        alert(data.message || 'Ошибка при входе');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Ошибка при подключении к серверу');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: regFirstName,
          lastName: regLastName,
          email: regEmail,
          password: regPassword
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Регистрация успешна! Теперь вы можете войти.');
        closeRegisterModal();
      } else {
        alert(data.message || 'Ошибка при регистрации');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Ошибка при подключении к серверу');
    }
  };
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div className='cont'>
        {!user ? (
        <>
          <button onClick={openLoginModal} className="login-btn">Войти</button>
          <button onClick={openRegisterModal} className="login-btn" style={{background: '#1ea667'}}>Зарегистрироваться</button>
        </>
      ) : (
        <div style={{marginBottom: '20px'}}>
          <span> Добро пожаловать, {user.firstName} {user.lastName}!</span>
          <button onClick={handleLogout} className="login-btn" style={{background: '#ff4444'}}>Выйти</button>
        </div>
      )}

      <Modal isOpen={loginModalIsOpen} onRequestClose={closeLoginModal} className="modal-content" overlayClassName="modal-overlay">
        <h2>Вход</h2>
        <form onSubmit={handleLogin} className="modal-form">
          <div className="form-group">
            <label>Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="form-input"/>
          </div>
          <div className="form-group">
            <label>Пароль:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="form-input"/>
          </div>
          <div className="modal-buttons">
            <button type="submit" className='submit-btn'>Войти</button>
            <button type="button" onClick={closeLoginModal} className='cancel-btn'>Отмена</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={registerModalIsOpen} onRequestClose={closeRegisterModal} className="modal-content" overlayClassName="modal-overlay">
        <h2>Регистрация</h2>
        <form onSubmit={handleRegister} className="modal-form">
          <div className="form-group">
            <label>Имя:</label>
            <input type="text" value={regFirstName} onChange={(e) => setRegFirstName(e.target.value)} required className="form-input"/>
          </div>
          <div className="form-group">
            <label>Фамилия:</label>
            <input type="text" value={regLastName} onChange={(e) => setRegLastName(e.target.value)} required className="form-input"/>
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required className="form-input"/>
          </div>
          <div className="form-group">
            <label>Пароль:</label>
            <input type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} required className="form-input"/>
          </div>
          <div className="modal-buttons">
            <button type="submit" className='submit-btn'>Зарегистрироваться</button>
            <button type="button" onClick={closeRegisterModal} className='cancel-btn'>Отмена</button>
          </div>
        </form>
      </Modal>

      <div className="slider">
         <AwesomeSlider className="slider">
          {animals.map((animal, index) => (
            <div key={index} data-src={animal.img}>
              <div className='textimg'>
                <h2>{animal.header}</h2>
                {animal.content}
              </div>
            </div>
          ))}
        </AwesomeSlider>
      </div>
    </div>
  );
}