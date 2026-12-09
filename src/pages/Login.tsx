export const Login = () => {
  return (
    <div className="border">
      <div className="flex flex-col">
        <input type="email" placeholder="Digite seu e-mail:" />
        <input type="password" placeholder="Digite sua senha:" />
      </div>
      <span>Ainda Não tem conta? clique aqui para cadastrar</span>
    </div>
  );
};
