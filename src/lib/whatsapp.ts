import type { Lead } from '../types/crm';

export function buildWhatsappLink(lead: Lead): string {
  const phone = lead.telefone.replace(/\D/g, '');
  const message = defaultMessage(lead);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function defaultMessage(lead: Lead): string {
  const firstName = lead.nome.split(' ')[0];
  return (
    `Oi, ${firstName}! Aqui é a Alessandra, da Ale Aguiar Arquitetura. ` +
    `Recebi seu contato e queria entender um pouco mais do seu projeto. ` +
    `Quando for melhor pra conversarmos?`
  );
}
