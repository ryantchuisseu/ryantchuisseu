#!/usr/bin/env node
/* AD Design — Proposition commerciale / grille tarifaire (style « Fiche client »).
   Usage : node build.js --client "Nom du client" --ref "AD-2026-001" --date "24 décembre 2026" [--out fichier.pdf]
   Sortie : un PDF A4 (6 pages) + le HTML source. Polices : Bricolage Grotesque + DM Sans (licence OFL). */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const CLIENT = arg('client', '………………………………'), REF = arg('ref', 'AD-2026-000'), DATE = arg('date', new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }));
const OUT = arg('out', `AD-Design_Proposition-commerciale_${REF}.pdf`);
const WA = '+237 6 42 06 63 59', TOTAL = 6;
const A = p => 'file://' + path.join(__dirname, 'assets', p);
const COL = { violet: '#6a48d0', blue: '#2f6df0', coral: '#f4727c', gold: '#f2b25f' };

/* ---------- composants ---------- */
const check = c => `<svg class="ck" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${c}"/><path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cell = (v, c) => v === '—' ? '<span class="no">—</span>' : v.startsWith('✓') ? `${check(c)}<span>${v.slice(1).trim()}</span>` : v;
function table(heads, rows, o = {}) {                                   // heads : [{n, c}], rows : [[label, a, b, c]]
  const w = o.w || [31, 23, 23, 23];
  return `<div class="tbl${o.big ? ' big' : ''}"><table><colgroup>${w.map(x => `<col style="width:${x}%">`).join('')}</colgroup>
  <thead><tr><th class="h0">${o.corner || 'Prestation incluse'}</th>${heads.map(h => `<th class="h" style="background:${h.c}">${h.n}${h.s ? `<small>${h.s}</small>` : ''}</th>`).join('')}</tr></thead><tbody>
  ${rows.map(r => `<tr><td class="lab">${r[0]}</td>${r.slice(1).map((v, i) => `<td class="v">${cell(v, heads[i].c)}</td>`).join('')}</tr>`).join('')}
  ${o.price ? `<tr class="price"><td class="lab">${o.price[0]}</td>${o.price.slice(1).map(v => `<td>${v}</td>`).join('')}</tr>` : ''}
  </tbody></table></div>`;
}
const sec = (n, t, s, c) => `<div class="sec"><div class="node" style="--c:${c}"><b>${n}</b></div><h2>${t}</h2><p class="sub">${s}</p><div class="rule"><i style="background:${c}"></i></div></div>`;
function page(n, body, o = {}) {
  const g = o.line || 'linear-gradient(180deg,#6a48d0,#2f6df0 55%,#f4727c)';
  return `<section class="page body${o.roomy ? ' roomy' : ''}"><div class="wm"></div><div class="vline" style="background:${g}"></div>
  <header><img class="lg" src="${A('logo.png')}"><div class="hr"><small>PROPOSITION COMMERCIALE</small><b>Grille tarifaire</b></div></header>
  <div class="content">${body}</div>
  <footer><span><b>AD Design</b> · Document confidentiel · Usage client</span><span class="pg"><b>${String(n).padStart(2, '0')}</b> / ${String(TOTAL).padStart(2, '0')}</span></footer></section>`;
}
const heads3 = [{ n: 'ESSENTIEL', c: COL.violet }, { n: 'PRO', c: COL.blue }, { n: 'SUR MESURE', s: 'sur devis', c: COL.coral }];

/* ---------- page 1 : couverture ---------- */
const cover = `<section class="page cover">
  <div class="ci" style="left:-150px;top:-170px;width:600px;height:600px;background:#6a4fd0;opacity:.9"></div>
  <div class="ci" style="left:215px;top:290px;width:360px;height:360px;background:#2f6df0;opacity:.95;z-index:0"></div>
  <div class="ci" style="left:70px;top:115px;width:500px;height:500px;background:#6e5ce6;opacity:.8"></div>
  <div class="ci" style="right:-110px;top:-60px;width:470px;height:470px;background:#e9a65c;opacity:.92"></div>
  <div class="ci" style="left:215px;top:130px;width:530px;height:530px;background:#e8766f;opacity:.82"></div>
  <div class="dot" style="right:60px;top:75px;width:56px;height:56px;background:#f4727c"></div><div class="dot" style="right:204px;top:324px;width:30px;height:30px;background:#6a48d0"></div>
  <div class="dot" style="right:-22px;top:420px;width:62px;height:62px;background:#2f6df0"></div><div class="dot" style="left:-18px;top:470px;width:42px;height:42px;background:#e9a65c"></div>
  <div class="dot" style="left:92px;top:555px;width:48px;height:48px;background:#6a48d0"></div>
  <svg class="path" viewBox="0 0 794 1123"><path d="M126 182 C 126 250, 214 262, 212 336 C 210 400, 90 440, 90 520 C 90 580, 60 580, 62 660 L 60 1123" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="14" stroke-linecap="round"/>
    <path d="M126 182 C 126 250, 214 262, 212 336 C 210 400, 90 440, 90 520 C 90 580, 60 580, 62 660 L 60 1123" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="212" cy="336" r="9" fill="#0d1140" stroke="#fff" stroke-width="3"/><circle cx="90" cy="552" r="9" fill="#0d1140" stroke="#fff" stroke-width="3"/><circle cx="63" cy="660" r="11" fill="#0d1140" stroke="#fff" stroke-width="3"/></svg>
  <div class="ctile"><img src="${A('logo.png')}"></div>
  <div class="ctext"><div class="kick"><i></i>PROPOSITION COMMERCIALE · GRILLE TARIFAIRE</div>
    <h1>VOTRE PROJET<br>A UN PRIX<br><em>CLAIR.</em></h1>
    <p>Trois formules, des services mensuels et des packs annuels : tout est détaillé ici pour choisir sans surprise.</p>
    <div class="chips"><span><b>01</b>Choisissez votre formule</span><span><b>02</b>Ajoutez l'accompagnement</span><span><b>03</b>Validez le devis</span></div></div>
  <div class="cfoot"><span>DESIGN WEB BY AD DESIGN</span><span>Document confidentiel</span></div></section>`;

/* ---------- page 2 : formules ---------- */
const p2 = `
<div class="info"><div class="ic">i</div><p><b>Proposition établie pour ${CLIENT}.</b> Référence <b>${REF}</b> · ${DATE} · valable <b>30 jours</b> à compter de son émission. Tarifs en Francs CFA (XAF, zone CEMAC), hors taxes sauf mention contraire.</p></div>
${sec('01', 'Nos formules', 'Création du site, du logo, du nom de domaine et de l’hébergement — 1re année incluse.', COL.violet)}
${table(heads3, [
  ['Pages du site', 'Jusqu’à 6 pages', 'Jusqu’à 12 pages', 'Pages illimitées (CMS)'],
  ['Design', 'Modèle personnalisé', 'Design sur mesure', 'Design sur mesure premium'],
  ['Paiement en ligne', 'Bouton de paiement simple', 'Intégré (Mobile Money, carte)', 'Multi-moyens + reçus automatiques'],
  ['Espace membre', '—', 'Espace basique (inscription, profil)', 'Espace avancé (adhésion, tableau de bord)'],
  ['Logo & identité visuelle', '1 proposition, 2 déclinaisons', '3 propositions + charte graphique', 'Identité complète + papeterie'],
  ['Nom de domaine (.org / .com)', '✓ 1 an inclus', '✓ 1 an inclus', '✓ 1 an inclus'],
  ['Hébergement web', '1 an (standard)', '1 an (performant)', '1 an (premium + sauvegardes auto.)'],
  ['Certificat de sécurité SSL', '✓ Inclus', '✓ Inclus', '✓ Inclus'],
  ['E-mails professionnels', '2 comptes', '5 comptes', '10 comptes'],
  ['Référencement (SEO)', 'SEO de base', 'SEO avancé', 'SEO avancé + fiche Google Business'],
  ['Compatibilité mobile', '✓ Oui', '✓ Oui', '✓ Oui'],
  ['Révisions incluses', '2 séries de retouches', '4 séries de retouches', 'Illimitées pendant le développement'],
  ['Formation à la prise en main', '3 h', '3 h + guide d’utilisation', 'Journée complète + support prioritaire 30 j'],
  ['Délai de livraison estimé', '3 à 4 semaines', '5 à 6 semaines', '7 à 8 semaines (selon le projet)'],
], { big: true, price: ['PRIX DE RÉALISATION', 'dès 150 000 FCFA', '200 000 FCFA', 'Sur devis'] })}
<p class="note">Ces montants couvrent la conception et la mise en ligne du site, la création du logo, ainsi que la première année de nom de domaine et d’hébergement.</p>`;

/* ---------- page 3 : prix + maintenance ---------- */
const card = (c, tag, price, unit, who, items) => `<div class="pc" style="--c:${c}"><div class="pt">${tag}</div><div class="pp">${price}</div><div class="pu">${unit}</div><div class="who">${who}</div><ul>${items.map(i => `<li>${check(c)}${i}</li>`).join('')}</ul></div>`;
const p3 = `
${sec('02', 'Prix de réalisation', 'Le choix de la formule, en un coup d’œil.', COL.blue)}
<div class="cards">
 ${card(COL.violet, 'ESSENTIEL', 'dès 150 000', 'FCFA', 'Pour lancer votre présence en ligne avec un site professionnel.', ['Jusqu’à 6 pages', 'Domaine + hébergement 1 an', '2 e-mails professionnels', 'Compatible mobile'])}
 ${card(COL.blue, 'PRO', '200 000', 'FCFA', 'Pour un site complet : plus de pages, logo, charte et visibilité.', ['Jusqu’à 12 pages sur mesure', 'Logo + charte graphique', 'Domaine + hébergement 1 an', 'SEO avancé · 5 e-mails pro'])}
 ${card(COL.coral, 'SUR MESURE', 'Sur devis', 'selon votre projet', 'Pour une boutique, une plateforme de formation ou un espace membres.', ['Boutique en ligne', 'Plateforme de formation', 'Espace membres et dons', 'Fonctionnalités à la demande'])}
</div>
<div class="two"><div class="mini"><b>Paiement de la réalisation</b><span><em>30 %</em> à la signature du devis · <em>70 %</em> à la livraison.</span></div>
<div class="mini"><b>Délais estimés</b><span><em>3 à 4</em> sem. Essentiel · <em>5 à 6</em> sem. Pro · <em>7 à 8</em> sem. Sur mesure.</span></div></div>
${sec('03', 'Maintenance technique du site', 'Abonnement mensuel, sans durée minimale — résiliable avec 30 jours de préavis.', COL.coral)}
${table([{ n: 'ESSENTIEL', c: COL.violet }, { n: 'PRO', c: COL.blue }, { n: 'PREMIUM', c: COL.coral }], [
  ['Mises à jour techniques', 'Mensuelles', 'Bimensuelles', 'Hebdomadaires'],
  ['Sauvegardes du site', 'Mensuelles', 'Hebdomadaires', 'Quotidiennes'],
  ['Suivi de sécurité', 'Basique', 'Renforcé', 'Renforcé + surveillance active'],
  ['Petites modifications de contenu', '1 h / mois', '2 h / mois', '4 h / mois'],
  ['Délai d’intervention', '72 h ouvrées', '48 h ouvrées', '24 h ouvrées (prioritaire)'],
], { big: true, price: ['ABONNEMENT MENSUEL', '10 000 FCFA / mois', '15 000 FCFA / mois', '37 500 FCFA / mois'] })}`;

/* ---------- page 4 : community management + packs ---------- */
const p4 = `
${sec('04', 'Community management', 'Faire vivre votre communauté sur les réseaux sociaux.', COL.gold)}
${table([{ n: 'STARTER', c: COL.violet }, { n: 'STANDARD', c: COL.blue }, { n: 'AVANCÉ', c: COL.coral }], [
  ['Réseaux gérés', '1 réseau (Facebook)', '2 réseaux (Facebook, Instagram)', '3 réseaux (Facebook, Instagram, LinkedIn)'],
  ['Publications', '2 posts / semaine', '4 posts / semaine', 'Contenu quotidien (6-7 posts / sem.)'],
  ['Visuels graphiques', 'Modèles simples', 'Visuels personnalisés', 'Visuels personnalisés + courtes vidéos'],
  ['Animation / modération', 'Basique', 'Réponses aux messages et commentaires', 'Modération active + veille communautaire'],
  ['Reporting mensuel', '—', 'Rapport simplifié', 'Rapport détaillé + recommandations'],
  ['Campagnes sponsorisées', '—', 'Sur demande (budget pub en sus)', 'Incluse (budget pub en sus)'],
], { price: ['ABONNEMENT MENSUEL', '20 000 FCFA / mois', '45 000 FCFA / mois', '80 000 FCFA / mois'] })}
<p class="note">Le budget publicitaire (Meta Ads, etc.), lorsqu’il est activé, reste à la charge du client et est distinct des honoraires de gestion.</p>
${sec('05', 'Packs annuels', 'Réalisation + 12 mois de maintenance et de community management, avec 10 % de remise de fidélité.', COL.violet)}
${table([{ n: 'PACK ESSENTIEL', c: COL.violet }, { n: 'PACK PRO', c: COL.blue }, { n: 'SUR MESURE', c: COL.coral }], [
  ['Réalisation (site + logo + domaine + hébergement 1 an)', '150 000 FCFA', '200 000 FCFA', 'Sur devis'],
  ['Maintenance × 12 mois', '10 000 × 12 = 120 000 FCFA', '15 000 × 12 = 180 000 FCFA', 'Premium : 37 500 × 12 = 450 000 FCFA'],
  ['Community management × 12 mois', '20 000 × 12 = 240 000 FCFA', '45 000 × 12 = 540 000 FCFA', 'Avancé : 80 000 × 12 = 960 000 FCFA'],
  ['Remise de fidélité pack annuel (10 %)', '− 51 000 FCFA', '− 92 000 FCFA', '− 10 % sur le total'],
], { corner: 'Composition du pack', price: ['TOTAL PACK ANNUEL', '459 000 FCFA', '828 000 FCFA', 'Sur devis'] })}
<p class="note">Le pack annuel peut être réglé mensuellement après le versement initial de 50 % sur la réalisation, sans frais supplémentaires.</p>`;

/* ---------- page 5 : à la carte, engagement, modalités ---------- */
const eng = (c, t, d) => `<div class="eg" style="--c:${c}"><i></i><b>${t}</b><span>${d}</span></div>`;
const p5 = `
${sec('06', 'Services à la carte', 'Pour aller plus loin, à la demande.', COL.blue)}
<div class="tbl small"><table><colgroup><col style="width:56%"><col style="width:24%"><col style="width:20%"></colgroup>
<thead><tr><th class="h0">Service</th><th class="h" style="background:${COL.violet}">Tarif</th><th class="h" style="background:${COL.violet}">Unité</th></tr></thead><tbody>
${[['Renouvellement du nom de domaine (à partir de l’an 2)', '10 000 – 20 000 FCFA', 'par an'], ['Renouvellement de l’hébergement (à partir de l’an 2)', '25 000 – 60 000 FCFA', 'par an'],
   ['Rédaction / mise à jour de contenu hors forfait', '7 500 FCFA', 'par heure'], ['Page ou fonctionnalité supplémentaire', '25 000 – 75 000 FCFA', 'par élément'],
   ['Formation supplémentaire de l’équipe', '12 500 FCFA', 'par heure'], ['Gestion de campagne publicitaire (Meta / Google Ads)', '30 000 FCFA', 'par mois (+ budget pub)']]
  .map(r => `<tr><td class="lab">${r[0]}</td><td class="v"><b>${r[1]}</b></td><td class="v">${r[2]}</td></tr>`).join('')}</tbody></table></div>
${sec('07', 'Notre engagement', 'Ce que vous retrouvez dans chaque projet.', COL.coral)}
<div class="egs">${eng(COL.violet, 'Un interlocuteur unique', 'Un accompagnement humain et de proximité, du début à la fin du projet.')}
${eng(COL.blue, 'Un paiement en ligne fiable', 'Une attention particulière à la fiabilité du module de paiement ou de don.')}
${eng(COL.coral, 'Une vraie flexibilité', 'Paiement échelonnable sur les abonnements.')}
${eng(COL.gold, 'Une totale transparence', 'Chaque ligne du devis peut être ajustée selon votre budget définitif.')}</div>
${sec('08', 'Modalités générales', 'Les règles du jeu, simplement.', COL.gold)}
<ul class="mod">
<li>${check(COL.violet)}<span><b>Validité du devis :</b> 30 jours à compter de la date d’émission.</span></li>
<li>${check(COL.blue)}<span><b>Réalisation :</b> 30 % à la commande, 70 % à la livraison.</span></li>
<li>${check(COL.coral)}<span><b>Abonnements :</b> facturation mensuelle, paiement en début de mois.</span></li>
<li>${check(COL.gold)}<span><b>Prix :</b> en Francs CFA (XAF), hors taxes sauf mention contraire.</span></li>
<li>${check(COL.violet)}<span><b>Nom de domaine :</b> il reste votre propriété ; les identifiants d’accès vous sont transmis dès l’activation.</span></li>
<li>${check(COL.blue)}<span>Toute prestation non listée fait l’objet d’un devis complémentaire.</span></li></ul>`;

/* ---------- page 6 : accord ---------- */
const sig = (t) => `<div class="sg"><b>${t}</b>${['Nom', 'Fonction', 'Date'].map(l => `<div class="f"><span>${l}</span><i></i></div>`).join('')}<div class="sb"><span>SIGNATURE</span></div></div>`;
const p6 = `
${sec('09', 'Bon pour accord', 'Votre signature valide la formule et les services choisis.', COL.blue)}
<div class="sgs">${sig(`Pour ${CLIENT}`)}${sig('Pour AD Design')}</div>
<div class="fin"><div class="fc c1"></div><div class="fc c2"></div><div class="fc c3"></div>
 <div class="fk"><i></i>ET MAINTENANT ?</div><h3>Merci.<br><span>La suite, on la construit ensemble.</span></h3>
 <p>Renvoyez ce devis signé à votre contact AD Design (WhatsApp, e-mail ou remise en main propre). Nous lançons le projet dès réception de l’acompte.</p>
 <div class="steps">${[['01', 'Accord', 'Signature du devis.', COL.violet], ['02', 'Acompte', '30 % à la signature.', COL.blue], ['03', 'Réalisation', 'Maquette, développement et révisions.', COL.coral], ['04', 'Mise en ligne', 'Livraison, solde de 70 % et formation.', COL.gold]]
   .map(s => `<div class="s"><i style="background:${s[3]}"></i><b style="color:${s[3]}">${s[0]}</b><strong>${s[1]}</strong><span>${s[2]}</span></div>`).join('')}</div>
 <div class="wa"><span>Une question ? Écrivez-nous</span><b>WhatsApp · ${WA}</b></div><div class="soon">À très vite !</div></div>`;

const css = `
@font-face{font-family:'Bricolage';src:url('${A('fonts/bricolage-grotesque-latin-wght-normal.woff2')}');font-weight:200 800}
@font-face{font-family:'DMSans';src:url('${A('fonts/dm-sans-latin-wght-normal.woff2')}');font-weight:100 1000}
@font-face{font-family:'DMSans';font-style:italic;src:url('${A('fonts/dm-sans-latin-wght-italic.woff2')}');font-weight:100 1000}
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DMSans',sans-serif;color:#0d1140;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:794px;height:1123px;overflow:hidden;page-break-after:always;break-after:page}
.body{background:linear-gradient(160deg,#eceefe 0%,#f8f5ff 42%,#fff3ef 100%)}
.wm{position:absolute;left:150px;top:330px;width:560px;height:560px;background:url('${A('logo_watermark.png')}') center/contain no-repeat;opacity:.16}
.vline{position:absolute;left:57px;top:0;bottom:0;width:4px;opacity:.9}
header{position:absolute;left:113px;right:57px;top:38px;height:56px;display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1.5px solid transparent;border-image:linear-gradient(90deg,#8d7be8,#f4a8a8) 1}
header .lg{width:40px;height:40px;border-radius:11px;box-shadow:0 4px 14px rgba(90,70,200,.25)}
.hr{text-align:right}.hr small{display:block;font-size:8.4px;letter-spacing:.26em;color:#7b7fa0;font-weight:500}.hr b{font-family:'Bricolage';font-weight:800;font-size:15px}
.content{position:absolute;left:113px;right:57px;top:112px;bottom:64px}
footer{position:absolute;left:113px;right:57px;bottom:30px;display:flex;justify-content:space-between;font-size:9.4px;color:#6c6f92}
footer b{color:#0d1140}.pg b{font-size:12px}
.sec{position:relative;margin:20px 0 12px}
.node{position:absolute;left:-95px;top:-5px;width:42px;height:42px;border-radius:50%;background:#fff;border:3.5px solid var(--c);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 7px color-mix(in srgb,var(--c) 14%,transparent),0 0 0 14px color-mix(in srgb,var(--c) 7%,transparent)}
.node b{font-family:'Bricolage';font-weight:800;font-size:15px;color:var(--c)}
.node:after{content:'';position:absolute;left:45px;top:17px;width:22px;height:2px;background:var(--c)}
.sec h2{font-family:'Bricolage';font-weight:800;font-size:27px;line-height:1.05;letter-spacing:-.01em}
.sub{font-style:italic;font-size:11.4px;color:#6c6f92;margin-top:3px}
.rule{height:2px;background:#d9d4f6;margin-top:8px;position:relative}.rule i{position:absolute;left:0;top:0;width:86px;height:2px}
.info{display:flex;gap:12px;align-items:flex-start;background:linear-gradient(90deg,#ece9ff,#fdeeee);border:1.5px solid #d8d2f6;border-radius:14px;padding:12px 14px;margin-bottom:6px}
.ic{flex:none;width:30px;height:30px;border-radius:50%;background:#6a48d0;color:#fff;font-weight:800;font-family:'Bricolage';display:flex;align-items:center;justify-content:center}
.info p{font-size:10.6px;line-height:1.5;color:#2b2f58}
.tbl{border-radius:14px;overflow:hidden;border:1.5px solid #dcd6f8;background:#fff;box-shadow:0 8px 24px rgba(60,50,160,.08)}
table{width:100%;border-collapse:collapse;font-size:10.2px}
th{color:#fff;font-weight:800;font-size:10.4px;letter-spacing:.06em;padding:9px 8px;text-align:center;font-family:'Bricolage'}
th small{display:block;font-weight:500;font-size:8px;letter-spacing:.08em;opacity:.9;font-family:'DMSans'}
th.h0{background:#0d1140;text-align:left;padding-left:12px;font-size:9.4px;letter-spacing:.12em}
td{padding:7px 8px;text-align:center;line-height:1.28;border-top:1px solid #ece8fb;color:#33375f;vertical-align:middle}
tbody tr:nth-child(even) td{background:#f7f5ff}
td.lab{text-align:left;font-weight:700;color:#0d1140;padding-left:12px}
td.v .ck{width:15px;height:15px;vertical-align:-3.5px;margin-right:5px}.no{color:#a3a5c0}
tr.price td{background:linear-gradient(90deg,#f4727c,#f2a15f)!important;color:#fff;font-family:'Bricolage';font-weight:800;font-size:12.6px;padding:11px 8px;border-top:0}
tr.price td.lab{font-size:9.6px;letter-spacing:.1em}
.small td{padding:9px 10px}
.big table{font-size:10.9px}.big td{padding:10px 9px}.big th{padding:11px 8px}.big tr.price td{padding:13px 8px;font-size:13.4px}
.roomy .sec{margin:30px 0 15px}.roomy .info{margin-bottom:10px;padding:14px 16px}.roomy .info p{font-size:11.2px}.small td.v{white-space:nowrap}
.note{font-style:italic;font-size:9.6px;color:#6c6f92;margin-top:7px;line-height:1.45}
.cards{display:flex;gap:12px}
.pc{flex:1;background:#fff;border:1.5px solid #dcd6f8;border-top:6px solid var(--c);border-radius:16px;padding:16px 14px 14px;box-shadow:0 8px 24px rgba(60,50,160,.09)}
.pt{font-family:'Bricolage';font-weight:800;font-size:10.6px;letter-spacing:.14em;color:var(--c)}
.pp{font-family:'Bricolage';font-weight:800;font-size:28px;line-height:1.05;margin-top:7px;letter-spacing:-.02em}.pu{font-size:9.8px;color:#6c6f92}.who{font-size:10px;line-height:1.4;font-style:italic;color:#44486f;margin:9px 0 6px;padding-bottom:9px;border-bottom:1px solid #ece8fb;min-height:50px}
.pc ul{list-style:none}.pc li{display:flex;gap:6px;align-items:flex-start;font-size:10.2px;line-height:1.3;margin-top:7px;color:#33375f}.pc .ck{flex:none;width:13px;height:13px;margin-top:0}
.two{display:flex;gap:12px;margin-top:14px}
.mini{flex:1;background:#fff;border:1.5px solid #dcd6f8;border-left:5px solid #6a48d0;border-radius:12px;padding:11px 13px;font-size:10.4px;line-height:1.4;color:#33375f}
.mini b{display:block;font-family:'Bricolage';font-size:11.6px;margin-bottom:2px;color:#0d1140}.mini em{font-style:normal;font-weight:800;color:#f4727c}
.egs{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.eg{position:relative;background:#fff;border:1.5px solid #dcd6f8;border-radius:13px;padding:11px 13px 11px 19px;box-shadow:0 6px 18px rgba(60,50,160,.07)}
.eg i{position:absolute;left:0;top:11px;bottom:11px;width:5px;border-radius:0 4px 4px 0;background:var(--c)}
.eg b{display:block;font-family:'Bricolage';font-size:12px;margin-bottom:2px}.eg span{font-size:9.8px;line-height:1.4;color:#44486f}
.mod{list-style:none;display:grid;gap:7px}.mod li{display:flex;gap:9px;align-items:flex-start;background:#fff;border:1.5px solid #e1dcf8;border-radius:11px;padding:8px 12px;font-size:10px;line-height:1.4;color:#33375f}
.mod .ck{flex:none;width:15px;height:15px;margin-top:1px}
.sgs{display:flex;gap:14px}.sg{flex:1;background:#fff;border:1.5px solid #dcd6f8;border-left:6px solid #6a48d0;border-radius:14px;padding:13px 14px;box-shadow:0 8px 24px rgba(60,50,160,.08)}
.sg>b{font-family:'Bricolage';font-size:13.5px;display:block;margin-bottom:8px}.f{display:flex;align-items:center;gap:10px;margin-bottom:7px;font-size:10px}.f span{width:56px;color:#44486f}.f i{flex:1;height:23px;border:1.5px solid #dcd6f8;border-radius:8px;background:#fbfaff}
.sb{height:118px;border:1.5px dashed #b8aef0;border-radius:11px;background:#faf9ff;position:relative;margin-top:4px}.sb span{position:absolute;right:11px;bottom:8px;font-size:8px;letter-spacing:.22em;color:#8c7be0}
.fin{position:relative;overflow:hidden;margin-top:26px;border-radius:22px;padding:26px 28px 24px;color:#fff;background:linear-gradient(135deg,#10133f,#25207a)}
.fc{position:absolute;border-radius:50%}.c1{right:-70px;top:-80px;width:290px;height:290px;background:#6a48d0;opacity:.6}.c2{right:60px;top:90px;width:210px;height:210px;background:#e8766f;opacity:.35}.c3{right:-50px;bottom:-90px;width:200px;height:200px;background:#e9a65c;opacity:.5}
.fin>*:not(.fc){position:relative}
.fk{font-size:9px;letter-spacing:.26em;color:#f2b25f;display:flex;align-items:center;gap:10px}.fk i{width:34px;height:2px;background:#f2b25f}
.fin h3{font-family:'Bricolage';font-weight:800;font-size:34px;line-height:1.05;margin-top:9px}.fin h3 span{font-weight:300;font-size:25px}
.fin p{font-size:11px;line-height:1.55;color:#cfd2f4;margin-top:10px;max-width:470px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:20px}.s{position:relative;padding-top:14px}.s i{position:absolute;left:0;top:0;width:7px;height:7px;border-radius:50%}.s:before{content:'';position:absolute;left:12px;right:0;top:3px;height:1px;background:rgba(255,255,255,.3)}
.s b{display:block;font-family:'Bricolage';font-weight:800;font-size:22px}.s strong{display:block;font-size:11.4px;margin:2px 0}.s span{font-size:9.4px;line-height:1.4;color:#bfc3ee}
.wa{margin-top:20px;display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:11px 16px;font-size:10.6px}.wa b{font-family:'Bricolage';font-size:14.5px;color:#fff}
.soon{position:absolute!important;right:36px;top:92px;font-family:'Bricolage';font-style:italic;font-weight:500;font-size:19px;color:#f2b25f;transform:rotate(-6deg)}
/* couverture */
.cover{background:linear-gradient(170deg,#0a0d3a 0%,#161262 60%,#221a78 100%)}
.ci,.dot{position:absolute;border-radius:50%}.cover .dot{opacity:.95}
.path{position:absolute;inset:0;width:794px;height:1123px}
.ctile{position:absolute;left:62px;top:58px;width:116px;height:116px;border-radius:30px;background:#fff;box-shadow:0 14px 40px rgba(0,0,40,.4);overflow:hidden}.ctile img{width:116px;height:116px}
.ctext{position:absolute;left:112px;right:70px;top:706px}
.kick{font-size:10px;letter-spacing:.28em;color:#f2b25f;display:flex;align-items:center;gap:14px;font-weight:500}.kick i{width:48px;height:2px;background:#f2b25f}
.cover h1{font-family:'Bricolage';font-weight:800;font-size:68px;line-height:.98;letter-spacing:-.02em;color:#fff;margin-top:16px}.cover h1 em{font-style:normal;color:#f2b25f}
.cover p{font-size:16px;line-height:1.5;color:#c4c8ee;margin-top:20px;max-width:500px}
.chips{display:flex;gap:10px;margin-top:22px}.chips span{font-size:11px;color:#e4e6ff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);padding:8px 14px;border-radius:30px}.chips b{color:#f2b25f;margin-right:8px;font-weight:700}
.cfoot{position:absolute;left:112px;right:70px;bottom:36px;display:flex;justify-content:space-between;font-size:9px;letter-spacing:.22em;color:#9ea2d6}`;

(async () => {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>AD Design — Proposition commerciale ${REF}</title><style>${css}</style></head><body>
  ${cover}${page(2, p2, { roomy: true })}${page(3, p3, { roomy: true, line: 'linear-gradient(180deg,#2f6df0,#6a48d0 60%,#f4727c)' })}${page(4, p4, { line: 'linear-gradient(180deg,#f2b25f,#f4727c 50%,#6a48d0)' })}${page(5, p5, { line: 'linear-gradient(180deg,#2f6df0,#f4727c 60%,#f2b25f)' })}${page(6, p6, { line: 'linear-gradient(180deg,#6a48d0,#2f6df0 50%,#f4727c)' })}</body></html>`;
  fs.writeFileSync(path.join(__dirname, 'proposition.html'), html);
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'proposition.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const over = await p.evaluate(() => [...document.querySelectorAll('.body')].map((pg, i) => { const c = pg.querySelector('.content'), r = c.getBoundingClientRect(), l = c.lastElementChild.getBoundingClientRect(); return [i + 2, 'libre ' + Math.round(r.bottom - l.bottom)]; }));
  console.log('espace libre en bas de page (px, négatif = déborde) :', JSON.stringify(over));
  await p.pdf({ path: path.join(__dirname, OUT), printBackground: true, preferCSSPageSize: true });
  await b.close(); console.log('→', OUT);
})();
