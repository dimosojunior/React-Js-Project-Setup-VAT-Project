import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import '../Styles/Auth.css';

//const EndPoint = 'https://twenzetuisrael.pythonanywhere.com';
import { EndPoint } from "../Constants/Links";

const MySwal = withReactContent(Swal);

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // registration states
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [first_name, setFirst_name] = useState('');
  const [last_name, setLast_name] = useState('');

  const emailRegex = /\S+@\S+\.\S+/;

  // error toast
  const showError = (message) => {
    MySwal.fire({
      toast: true,
      icon: 'error',
      title: message,
      position: 'top-end',
      showConfirmButton: false,
      timer: 4000,
      timerProgressBar: true,
      background: '#fff',
      color: '#d32f2f',
      customClass: {
        popup: 'swal2-rounded',
      },
    });
  };

  // loader modal
  const showLoader = (message) => {
    MySwal.fire({
      title: '<h2 style="font-weight:bold; color:#2e86c1">Twenzetu Israel</h2>',
      html: `<div style="font-size:16px; margin-top:10px;">${message}</div>`,
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => {
        Swal.showLoading();
      },
      customClass: {
        popup: 'swal2-rounded',
      },
    });
  };

  // success modal
  const showSuccess = (message, redirect = true) => {
    MySwal.fire({
      icon: 'success',
      title: 'Hongera!',
      text: message,
      showConfirmButton: false,
      timer: 2000,
      background: '#fff',
      customClass: {
        popup: 'swal2-rounded',
      },
    }).then(() => {
      if (redirect) {
        window.location.href = '/';
      }
    });
  };

  const handleError = (error) => {
    console.log('LOGIN/REGISTER ERROR:', error);

    Swal.close(); // funga loader kwanza
    setLoading(false);

    if (error.response) {
      if (error.response.data.error) {
        showError(error.response.data.error);
      } else if (typeof error.response.data === 'object') {
        let messages = [];
        Object.keys(error.response.data).forEach((key) => {
          messages.push(`${key}: ${error.response.data[key]}`);
        });
        showError(messages.join(' | '));
      } else {
        showError('Taarifa zako sio sahihi.');
      }
    } else if (error.request) {
      showError('Hakuna response kutoka server, jaribu tena.');
    } else {
      showError(error.message || 'Kuna tatizo, jaribu tena.');
    }
  };

  const handleLogin = async () => {
    if (!username || !password) {
      showError('Tafadhali jaza taarifa zote.');
      return;
    }

    setLoading(true);
    showLoader('Inakamilisha kuingia...');

    try {
      const response = await axios.post(`${EndPoint}/Account/login_user/`, {
        username,
        password,
      });

      const token = response.data.token;
      localStorage.setItem('userToken', token);

      const userResponse = await axios.get(`${EndPoint}/Account/user_data/`, {
        headers: { Authorization: `Token ${token}` },
      });
      const userData = userResponse.data;
      localStorage.setItem('userData', JSON.stringify(userData));

      Swal.close();
      setLoading(false);
      showSuccess('Umefanikiwa kuingia!');
    } catch (error) {
      handleError(error);
    }
  };

  const handleRegister = async () => {
    if (!username || !password || !password2) {
      showError('Tafadhali jaza taarifa zote.');
      return;
    }

    if (password !== password2) {
      showError('Neno siri uliloingiza halifanani.');
      return;
    }

    if (password.length < 4) {
      showError('Neno siri linapaswa kuwa na tarakimu zaidi ya 4.');
      return;
    }

    if (email && !emailRegex.test(email)) {
      showError('Tafadhali ingiza email sahihi.');
      return;
    }

    setLoading(true);
    showLoader('Inakamilisha usajili...');

    try {
      await axios.post(`${EndPoint}/Account/register_user/`, {
        username,
        password,
        email,
        phone,
        first_name,
        last_name,
      });

      Swal.close();
      setLoading(false);
      showSuccess('Umefanikiwa kusajili, sasa ingia.', false);

      setIsLogin(true);
      setUsername('');
      setPassword('');
      setPassword2('');
      setEmail('');
      setFirst_name('');
      setLast_name('');
      setPhone('');
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? 'Login' : 'Register'}</h2>

        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Jina la kwanza"
              value={first_name}
              onChange={(e) => setFirst_name(e.target.value)}
            />
            <input
              type="text"
              placeholder="Jina la mwisho"
              value={last_name}
              onChange={(e) => setLast_name(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Namba ya simu"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </>
        )}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Neno siri"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="show-pass-btn"
          >
            {showPassword ? 'Ficha' : 'Onyesha'}
          </button>
        </div>

        {!isLogin && (
          <input
            type="password"
            placeholder="Rudia neno siri"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
          />
        )}

        <button
          onClick={isLogin ? handleLogin : handleRegister}
          className="auth-btn"
          disabled={loading}
        >
          {isLogin ? 'Ingia' : 'Sajili'}
        </button>

        <p className="toggle-text">
          {isLogin ? 'Huna akaunti? ' : 'Tayari una akaunti? '}
          <span onClick={() => setIsLogin(!isLogin)} className="toggle-link">
            {isLogin ? 'Sajili hapa' : 'Ingia hapa'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Auth;
