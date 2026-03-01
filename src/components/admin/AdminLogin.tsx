import { useState, type FormEvent } from 'react';
import { useAdmin } from '../../context/AdminContext';

interface Props {
  onClose: () => void;
}

export default function AdminLogin({ onClose }: Props) {
  const { login }    = useAdmin();
  const [senha, setSenha]   = useState('');
  const [erro, setErro]     = useState('');
  const [loading, setLoad]  = useState(false);
  const [shake, setShake]   = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoad(true);
    setTimeout(() => {
      const ok = login(senha);
      setLoad(false);
      if (ok) {
        onClose();
      } else {
        setErro('Senha incorreta. Tente novamente.');
        setShake(true);
        setSenha('');
        setTimeout(() => setShake(false), 500);
      }
    }, 600);
  };

  return (
    <div className="adm-overlay" onClick={onClose}>
      <div className={`adm-login-card${shake ? ' adm-shake' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button className="adm-login-close" onClick={onClose} aria-label="Fechar">
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="adm-login-icon">
          <i className="fa-solid fa-shield-halved" />
        </div>
        <h2>Área Restrita</h2>
        <p>Acesso exclusivo para administradores.</p>

        <form onSubmit={handleSubmit}>
          <div className="adm-field">
            <label htmlFor="adm-senha">Senha de administrador</label>
            <div className="adm-input-wrap">
              <i className="fa-solid fa-lock" />
              <input
                id="adm-senha"
                type="password"
                autoComplete="current-password"
                placeholder="••••••"
                value={senha}
                onChange={(e) => { setSenha(e.target.value); setErro(''); }}
                autoFocus
              />
            </div>
            {erro && <span className="adm-error"><i className="fa-solid fa-circle-exclamation" /> {erro}</span>}
          </div>

          <button type="submit" className="adm-login-btn" disabled={loading || !senha}>
            {loading
              ? <><i className="fa-solid fa-spinner fa-spin" /> Verificando...</>
              : <><i className="fa-solid fa-right-to-bracket" /> Entrar</>
            }
          </button>
        </form>
      </div>
    </div>
  );
}
