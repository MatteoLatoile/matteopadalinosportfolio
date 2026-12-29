# Programme partenaires — Studio V3

Ce correctif remplace la V2. Il conserve les tables Supabase, les utilisateurs Auth, les mots de passe existants, les candidatures et les commissions. Il ne contient aucune cle ni fichier .env. Aucun SQL a relancer.

Installation :
- Arreter le serveur Next.js.
- Extraire le ZIP a la racine de portfolio-new en autorisant le remplacement.
- Si undici n'est pas deja installe, npm install undici.
- npm run dev

Pages :
- /fr/partenaires : presentation du programme et conditions
- /fr/partenaires/portal : connexion (par defaut), tableau de bord ou candidature
- /fr/partenaires/portal?mode=signup : creation de compte
- /en/partners/portal et /ar/partners/portal : versions traduites

Un compte deja existant doit utiliser Se connecter, pas Creer un compte. Le meme formulaire sert aux administrateurs et aux partenaires. L'adresse PARTNERS_ADMIN_EMAIL doit correspondre au compte confirme de l'administrateur. Si la confirmation email est obligatoire, ouvrir le lien avant la connexion. Ne pas creer un nouveau compte pour remplacer un compte existant.

Configurer les liens de confirmation et de recuperation : Supabase > Authentication > URL Configuration > Redirect URLs. En local, autoriser http://localhost:3000/**. En production, utiliser le vrai domaine et autoriser les URL exactes du portail avec ?mode=login et ?mode=reset pour les trois langues. Configurer le Site URL sur le vrai domaine et verifier l'envoi des emails (SMTP personnalise recommande pour l'usage public). Le lien de recuperation PKCE doit etre ouvert dans le meme navigateur que celui ayant demande la recuperation. La reinitialisation n'est pas verifiee sur le service Supabase reel.

Administration :
1. Vue d'ensemble : candidatures, partenaires actifs, projets signes et commissions.
2. Partenaires : recherche, filtres et validation.
3. Pipeline : ajouter un prospect, le qualifier, passer au devis puis au statut signe.
4. Finances : enregistrer un encaissement net eligible, consulter les 15 % et marquer le versement reel ou annuler. Pas de transfert d'argent automatique.

Partenaire : compte > candidature > validation > lien actif, kit commercial, suivi des prospects et commissions.

Validation : TypeScript, ESLint sur les fichiers modifies, build Next.js, routes FR/EN/AR, tests API avec service Auth et REST simule (login existant, identifiants incorrects, inscription, recuperation PKCE, changement de mot de passe, reprise des lectures, ecriture non rejouee), controle visuel du formulaire et changement vers inscription. Les vrais appels Supabase et les emails en production necessitent une verification avec le compte reel. Les timeouts reseau peuvent encore se produire.
