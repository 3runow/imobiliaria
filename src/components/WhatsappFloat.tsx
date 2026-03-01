const WA_LINK =
  'https://wa.me/5513999999999?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20imóveis.';

export default function WhatsappFloat() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="WhatsApp"
    >
      <i className="fa-brands fa-whatsapp" />
    </a>
  );
}
