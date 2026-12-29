import { useState } from 'react';

type Props = { kind: 'assistance' | 'benevolat' | 'participation' | 'financement' | 'partenariat' };
const config = {
  assistance: { title: 'Demande d’assistance', intro: 'Décrivez votre demande. Évitez de transmettre des informations médicales ou des documents sensibles dans ce formulaire de démonstration.', subject: 'Demande d’assistance AMO' },
  benevolat: { title: 'Devenir bénévole', intro: 'Proposez votre temps, vos compétences et votre énergie au service des actions de l’AMO.', subject: 'Candidature bénévolat AMO' },
  participation: { title: 'Participer à une action', intro: 'Manifestez votre intérêt pour un événement, une campagne ou une action de terrain.', subject: 'Participation à une action AMO' },
  financement: { title: 'Soutenir financièrement', intro: 'Indiquez comment vous souhaitez contribuer. L’équipe vous recontactera pour vous communiquer les modalités vérifiées.', subject: 'Soutien financier AMO' },
  partenariat: { title: 'Proposer un partenariat', intro: 'Présentez votre organisation et les pistes de collaboration que vous souhaitez explorer.', subject: 'Proposition de partenariat AMO' }
};
export default function EngagementForm({ kind }: Props) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const c = config[kind];
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError('');
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    if (!name || !email) { setError('Merci de renseigner votre nom et votre adresse e-mail.'); return; }
    const lines = [...form.entries()].filter(([k]) => k !== 'privacy').map(([k,v]) => `${k}: ${v}`).join('\n');
    const body = encodeURIComponent(`${lines}\n\nConsentement : ${form.get('privacy') ? 'oui' : 'non'}`);
    const href = `mailto:contact@orphemaroc.com?subject=${encodeURIComponent(c.subject)}&body=${body}`;
    window.location.href = href;
    setSent(true);
  }
  return <form className="engagement-form" onSubmit={submit}>
    <div className="form-heading"><span className="form-step">FORMULAIRE AMO</span><h2>{c.title}</h2><p>{c.intro}</p></div>
    <div className="form-grid">
      <label>Nom complet *<input name="name" autoComplete="name" required placeholder="Votre nom et prénom" /></label>
      <label>E-mail *<input name="email" type="email" autoComplete="email" required placeholder="vous@exemple.com" /></label>
      <label>Téléphone<input name="phone" type="tel" placeholder="+212 ..." /></label>
      <label>Ville<input name="city" placeholder="Votre ville" /></label>
      {kind === 'benevolat' && <label>Compétences / domaines d’intérêt<select name="skills"><option>Choisir</option><option>Éducation et soutien scolaire</option><option>Événementiel</option><option>Communication</option><option>Administratif</option><option>Santé et accompagnement</option><option>Autre</option></select></label>}
      {kind === 'participation' && <label>Action concernée<select name="action"><option>Forum National de l’Orphelin</option><option>Rentrée pédagogique</option><option>Solidarité et dignité</option><option>Réussite et insertion</option><option>Loisirs éducatifs</option><option>Autre / à préciser</option></select></label>}
      {kind === 'financement' && <label>Type de soutien<select name="support"><option>Contribution financière</option><option>Soutien matériel</option><option>Prise en charge d’un besoin</option><option>Autre</option></select></label>}
      {kind === 'partenariat' && <><label>Organisation<input name="organization" placeholder="Nom de votre organisation" /></label><label>Type de partenariat<select name="partnership"><option>Entreprise</option><option>Institution</option><option>Association</option><option>Établissement de formation</option><option>Autre</option></select></label></>}
      <label className="full">Votre message<textarea name="message" rows={5} placeholder="Présentez votre demande ou votre proposition..." /></label>
    </div>
    <label className="privacy"><input type="checkbox" name="privacy" required /> J’accepte que l’AMO utilise ces informations pour répondre à ma demande.</label>
    {error && <p className="form-error">{error}</p>}
    {sent && <p className="form-success">Votre application e-mail va s’ouvrir avec votre demande préremplie. Aucun enregistrement serveur n’est effectué sur cette version.</p>}
    <button className="form-submit" type="submit">Préparer ma demande <span>↗</span></button>
    <p className="form-note">Version de démonstration : l’envoi dépend de votre logiciel de messagerie. Un backend sécurisé sera nécessaire pour recevoir et suivre les demandes automatiquement.</p>
    <style>{`
      .engagement-form{background:white;border:1px solid #e3e9e9;padding:clamp(22px,4vw,42px);box-shadow:0 20px 60px rgba(15,49,62,.06)}
      .form-step{font-size:.67rem;letter-spacing:.17em;font-weight:800;color:#269dcc}
      .form-heading h2{font:600 clamp(1.7rem,3vw,2.4rem) Manrope,sans-serif;letter-spacing:-.05em;margin:12px 0}
      .form-heading p{color:#64747d;line-height:1.7;max-width:650px;font-size:.9rem}
      .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:19px;margin-top:28px}
      .form-grid label{display:grid;gap:8px;font-size:.78rem;font-weight:700;color:#33444c}
      .form-grid input,.form-grid select,.form-grid textarea{width:100%;border:1px solid #dce5e7;background:#fbfcfc;padding:13px 14px;border-radius:2px;outline:none;color:#17252d;font-size:.88rem}
      .form-grid input:focus,.form-grid select:focus,.form-grid textarea:focus{border-color:#269dcc;box-shadow:0 0 0 3px rgba(38,157,204,.1)}
      .form-grid .full{grid-column:1/-1}
      .privacy{display:flex;align-items:flex-start;gap:10px;margin:22px 0;font-size:.76rem;color:#64747d;line-height:1.5}
      .privacy input{margin-top:2px;accent-color:#269dcc}
      .form-submit{border:0;background:#17252d;color:white;padding:15px 20px;font-weight:700;cursor:pointer}
      .form-submit span{color:#8ed7ed;margin-left:16px}
      .form-error{color:#a73535;font-size:.82rem}.form-success{padding:12px;background:#eef8f3;color:#286345;font-size:.82rem;line-height:1.5}
      .form-note{font-size:.69rem;color:#849198;line-height:1.6;margin-top:18px}
      @media(max-width:600px){.form-grid{grid-template-columns:1fr}.form-grid .full{grid-column:auto}}
    `}</style>
  </form>;
}
