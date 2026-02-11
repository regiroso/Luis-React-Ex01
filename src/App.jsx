import './styles/theme.css';
import './styles/global.css';



export function App() {
  const handleLogin = (event) => {
    event.preventDefault();
    console.log('Login executado!');
    // Lógica de autenticação aqui
  };

  return (
    <main>
      <h1>Bem-vindo</h1>
      <p>Faça login para acessar o sistema SaaS</p>
      
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          required
          autoComplete="email"
        />
        <input
          type="password"
          placeholder="Senha"
          required
          autoComplete="current-password"
        />
        <button type="submit">Entrar</button>
      </form>
    </main>
  );
}



