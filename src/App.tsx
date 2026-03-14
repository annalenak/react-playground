import { useState } from 'react';

import './App.css';
import AdminPanel from './pages/AdminPanel';
import LoginForm from './pages/Login';

function App() {
  const [isLoggedIn] = useState(true);

  return (
    <>
      <div>{isLoggedIn ? <AdminPanel /> : <LoginForm />}</div>
    </>
  );
}

export default App;
