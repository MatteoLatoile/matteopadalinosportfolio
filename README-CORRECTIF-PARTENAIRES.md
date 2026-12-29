# Correctif de fiabilite - Programme partenaires

Ce ZIP est un patch pour le portfolio existant. Il ne remplace ni la base de donnees, ni les comptes, ni les fichiers de configuration. Il faut avoir installe le module undici (npm install undici si necessaire).

1. Arreter Next.js avec Ctrl+C.
2. Extraire le ZIP a la racine de portfolio-new en autorisant le remplacement des fichiers.
3. Lancer npm run dev.
4. Ouvrir /fr/partenaires et essayer la connexion et l'actualisation.

Modifications :
- Connexions HTTP reutilisees, limitees a deux connexions par origine.
- Relance controlee des lectures en cas de probleme temporaire, et du login seulement lorsque la connexion TCP/TLS n'a pas ete etablie.
- Aucun encaissement ni versement automatiquement rejoue.
- Authentification et erreurs temporaires distinctes ; une coupure ne doit pas deconnecter l'utilisateur.
- L'inscription, la connexion et les ecritures sont accusees independamment du rechargement du tableau de bord.
- Evite le double chargement React en developpement.
- Logs serveur sans mot de passe, cle ni jeton.

Verification : TypeScript, tests de l'API Next.js avec service local simule (401 sans session, retry lecture 503, login, ecriture acquittee une seule fois meme si lecture indisponible, session conservee lors du 503 Auth, reprise des lectures).
Les vrais appels Supabase n'ont pas ete testes ici. Le correctif ne peut pas rendre joignable un serveur que le reseau local bloque. En cas de nouveau UND_ERR_CONNECT_TIMEOUT, essayer un autre reseau ou une Preview Vercel apres y avoir ajoute les quatre variables (ne pas versionner .env.local).
