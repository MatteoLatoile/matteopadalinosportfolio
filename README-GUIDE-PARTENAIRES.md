# Guide de demarrage V4

Patch pour la version Studio V3 du programme partenaires.
Arreter npm run dev, extraire le ZIP a la racine de portfolio-new avec remplacement, puis npm run dev.

Le guide s'affiche automatiquement lors du premier acces de chaque compte a son tableau de bord dans ce navigateur. Cinq etapes selon le role (administrateur ou partenaire), en FR/EN/AR. Le bouton Guide de demarrage permet de le relire. Passer ou terminer memorise le choix localement, sans nouvelle table ni requete reseau. Sur un autre navigateur/appareil, le guide peut reapparaitre. Les utilisateurs existants verront aussi le guide une fois lors de leur premier acces apres installation.

Aucun SQL, aucune nouvelle dependance, aucune modification du .env.local ou des comptes. Le seul ajout dans l'API est l'identifiant du compte authentifie dans le snapshot, afin de distinguer les choix de chaque utilisateur sur un appareil partage.

Tests : TypeScript, ESLint, ouverture automatique sur admin et partenaire simules, navigation entre les etapes, fermeture, non-reapparition au rechargement, relecture et redirection vers la candidature. Pas de verification sur les vrais comptes Supabase.
