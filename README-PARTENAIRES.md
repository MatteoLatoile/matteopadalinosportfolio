# Installation du programme partenaires — Portfolio Mattéo

Le module conserve la navigation et la DA existantes, en FR / EN / AR (RTL). Un seul programme commercial : 15 %, sans rémunération du recrutement ou d'une simple recommandation.

## 1. Installer le ZIP
Depuis PowerShell, dans le dossier du portfolio, sauvegarder les modifications en cours (git status), puis extraire le ZIP à la racine. Il remplace seulement les fichiers d'intégration de la navigation, du formulaire et des dictionnaires, et ajoute les modules Partenaires. Aucune nouvelle dépendance npm.

## 2. Créer la base dédiée
Dans Supabase, créer un projet dédié au portfolio (ou sélectionner celui réservé à celui-ci).
- Ouvrir SQL Editor, coller le contenu entier de supabase/partners.sql et exécuter une fois.
- Dans Authentication, activer Email + mot de passe et confirmation d'e-mail.
- Configurer l'URL du site et le fournisseur d'envoi d'e-mails adapté à la production.
- Créer le compte administrateur avec la même adresse que PARTNERS_ADMIN_EMAIL, et confirmer son e-mail. Le rôle administrateur est déterminé côté serveur par l'adresse confirmée. Ne pas donner accès au compte administrateur aux partenaires.

## 3. Variables d'environnement
Copier les quatre lignes de env.partners.example dans .env.local (ne pas écraser les autres variables). Récupérer les valeurs dans les paramètres API du projet Supabase.
- SUPABASE_URL : URL du projet.
- SUPABASE_ANON_KEY : clé publishable (ou ancienne clé anon).
- SUPABASE_SERVER_KEY : clé secret (ou ancienne service_role). SERVEUR UNIQUEMENT, jamais préfixer NEXT_PUBLIC_, ne pas la mettre dans Git ou un message.
- PARTNERS_ADMIN_EMAIL : votre propre adresse de connexion administrateur.

Définir les mêmes variables dans l'environnement du déploiement. Redémarrer le serveur Next.js après configuration.

## 4. Essai local
npm run dev

http://localhost:3000/fr/partenaires
http://localhost:3000/en/partners
http://localhost:3000/ar/partners

1. Créer un compte commercial avec une adresse distincte et confirmer l'e-mail, se connecter puis envoyer la candidature.
2. Se connecter avec le compte administrateur dans un autre navigateur ou après déconnexion ; activer la candidature.
3. Reconnecter le compte commercial et copier son lien. Ouvrir le lien dans une fenêtre privée distincte.
4. Remplir le formulaire Contact et cliquer sur WhatsApp. La référence MP-... et le code sont inscrits dans le message, sans transmettre le contenu du questionnaire à la base. Le clic enregistre une intention, pas la preuve de l'envoi du message.
5. Depuis l'administration, vérifier que le client est nouveau et que le partenaire a réellement facilité l'échange, puis changer le statut du prospect en Qualifié / Devis envoyé / Signé.
6. Enregistrer un encaissement réel (montant net éligible, EUR, SAR ou USD, référence unique de paiement). La commission est calculée dans PostgreSQL avec arrondi au centime, à 15 %. Chaque devise reste distincte.
7. Après un versement effectué hors du site, marquer la commission versée. Le bouton ne déclenche aucun virement ni paiement. Une commission encore en attente peut être annulée.
8. Pour une mise en relation sans lien, utiliser Ajouter un prospect dans l'administration.

## Comportement et limites
- L'attribution par navigateur conserve le premier code valide syntaxiquement pendant 60 jours. Un partenaire actif est vérifié côté serveur à l'enregistrement du clic. Le code reste dans le message WhatsApp si la base est indisponible ; rattachement manuel possible. La validation humaine prime pour les doublons, clients existants ou attribution contestée.
- Les partenaires ne reçoivent pas les coordonnées des prospects, ni leur description. Leur espace montre les références, états et commissions de leurs propres prospects. Les tables Supabase ont RLS et sont accessibles uniquement par l'API serveur, qui vérifie la session et les droits.
- Les montants saisis doivent correspondre à l'argent réellement encaissé, hors taxes et frais tiers convenus. Les remboursements et régularisations de sommes déjà versées sont à traiter manuellement avant de finaliser les conditions. Pas de versement automatique.
- Le portail affiche jusqu'à 1000 éléments par catégorie ; prévoir pagination/export si le volume augmente. Le lien d'affiliation n'est actif qu'après validation. Les comptes doivent confirmer leur e-mail ; si une personne oublie son mot de passe, la réinitialisation est à gérer dans Supabase (aucun écran de récupération inclus).
- Avant ouverture au public, valider les conditions du programme, modalités de versement, règles de confidentialité et d'attribution applicables à votre activité. Aucun engagement contractuel automatique n'est créé par la candidature.
- Le build et les vérifications statiques peuvent fonctionner sans clés. Les tests réels inscription, confirmation e-mail, SQL, et suivi de commission exigent un projet Supabase configuré.
