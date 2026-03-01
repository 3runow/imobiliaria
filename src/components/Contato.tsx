import { type ChangeEvent, type FormEvent, useState } from 'react';
import { useAdmin } from '../context/AdminContext';

interface FormData {
  nome: string;
  telefone: string;
  email: string;
  tipo: string;
  mensagem: string;
}

const INITIAL: FormData = { nome: '', telefone: '', email: '', tipo: '', mensagem: '' };

const WA_NUMBER = '5513999999999';

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length >= 11) return digits.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  if (digits.length >= 7)  return digits.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  if (digits.length >= 3)  return digits.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
  return digits.length >= 1 ? `(${digits}` : digits;
}

export default function Contato() {
  const { addLead }         = useAdmin();
  const [form, setForm]       = useState<FormData>(INITIAL);
  const [errors, setErrors]   = useState<Partial<FormData>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newValue = name === 'telefone' ? maskPhone(value) : value;
    setForm((prev) => ({ ...prev, [name]: newValue }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.nome.trim())     newErrors.nome     = 'Informe seu nome.';
    if (!form.telefone.trim()) newErrors.telefone = 'Informe seu telefone.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Capture before reset
    const snapshot = { ...form };
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setForm(INITIAL);

      // Salva lead no painel admin
      addLead({
        nome:     snapshot.nome,
        telefone: snapshot.telefone,
        email:    snapshot.email,
        tipo:     snapshot.tipo,
        mensagem: snapshot.mensagem,
      });

      const msg = encodeURIComponent(
        `Olá! Vi o site da Home My Life.\nNome: ${snapshot.nome}\nTelefone: ${snapshot.telefone}` +
        (snapshot.tipo ? `\nInteresse: ${snapshot.tipo}` : '') +
        (snapshot.mensagem ? `\nMensagem: ${snapshot.mensagem}` : '')
      );
      window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
      setTimeout(() => setSuccess(false), 6000);
    }, 1200);
  };

  return (
    <section id="contato" className="section contato">
      <div className="container contato-inner">
        {/* Info */}
        <div className="contato-info fade-in">
          <span className="section-tag">Fale conosco</span>
          <h2>Pronto para encontrar seu imóvel?</h2>
          <p>
            Entre em contato agora mesmo. Nossa equipe está pronta para te atender e apresentar as
            melhores opções disponíveis em Praia Grande.
          </p>
          <ul className="contato-lista">
            <li>
              <div className="contato-icon"><i className="fa-brands fa-whatsapp" /></div>
              <div>
                <strong>WhatsApp</strong>
                <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  (13) 9 9999-9999
                </a>
              </div>
            </li>
            <li>
              <div className="contato-icon"><i className="fa-solid fa-envelope" /></div>
              <div>
                <strong>E-mail</strong>
                <a href="mailto:contato@homemylife.com.br">contato@homemylife.com.br</a>
              </div>
            </li>
            <li>
              <div className="contato-icon"><i className="fa-solid fa-location-dot" /></div>
              <div>
                <strong>Localização</strong>
                <span>Praia Grande – SP</span>
              </div>
            </li>
            <li>
              <div className="contato-icon"><i className="fa-brands fa-instagram" /></div>
              <div>
                <strong>Instagram</strong>
                <a href="https://www.instagram.com/homemylifeimoveis.pg" target="_blank" rel="noopener noreferrer">
                  @homemylifeimoveis.pg
                </a>
              </div>
            </li>
          </ul>

          <a
            href={`https://wa.me/${WA_NUMBER}?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20imóveis.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <i className="fa-brands fa-whatsapp" /> Chamar no WhatsApp
          </a>
        </div>

        {/* Form */}
        <div className="contato-form-wrap fade-in">
          <form className="contato-form" onSubmit={handleSubmit} noValidate>
            <h3>Envie uma mensagem</h3>

            <div className="form-group">
              <label htmlFor="nome">Nome completo *</label>
              <input
                id="nome" name="nome" type="text"
                placeholder="Seu nome" value={form.nome}
                onChange={handleChange}
                style={{ borderColor: errors.nome ? '#e05252' : undefined }}
              />
              {errors.nome && <span className="form-error">{errors.nome}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="telefone">Telefone / WhatsApp *</label>
              <input
                id="telefone" name="telefone" type="tel"
                placeholder="(13) 9 0000-0000" value={form.telefone}
                onChange={handleChange}
                style={{ borderColor: errors.telefone ? '#e05252' : undefined }}
              />
              {errors.telefone && <span className="form-error">{errors.telefone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email" name="email" type="email"
                placeholder="seu@email.com" value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="tipo">Tipo de imóvel de interesse</label>
              <select id="tipo" name="tipo" value={form.tipo} onChange={handleChange}>
                <option value="">Selecione...</option>
                <option value="apartamento">Apartamento</option>
                <option value="casa">Casa</option>
                <option value="cobertura">Cobertura</option>
                <option value="outro">Outro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="mensagem">Mensagem</label>
              <textarea
                id="mensagem" name="mensagem" rows={4}
                placeholder="Descreva o que você procura..."
                value={form.mensagem} onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading
                ? <><i className="fa-solid fa-spinner fa-spin" /> Enviando...</>
                : <><i className="fa-solid fa-paper-plane" /> Enviar Mensagem</>
              }
            </button>

            {success && (
              <div className="form-success show">
                <i className="fa-solid fa-circle-check" /> Mensagem enviada! Em breve entraremos em contato.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
