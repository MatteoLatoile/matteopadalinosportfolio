# Programme partenaires V5 — installation

Mise à jour du portail existant (V3/V4). Aucun changement de clés, de mot de passe ni de compte.

1. Arrêter le serveur Next.js (Ctrl+C).
2. Extraire les fichiers à la racine de portfolio-new avec remplacement.
3. Ouvrir le fichier supabase/partners-simple-v5.sql dans le SQL Editor du projet Supabase existant et exécuter le script complet. Cette migration est additive, ne supprime aucune donnée et peut être rejouée.
4. Redémarrer npm run dev et ouvrir /fr/partenaires/portal.

## Utilisation

- Partenaire : Mon espace pour déclarer un client, partager son lien et suivre ses clients. Une déclaration doit être accompagnée d'une mise en relation consentie via le contact du portfolio. Mes gains récapitule les commissions dues et versées.
- Administration : Partenaires pour valider les candidatures ; Clients pour suivre les projets et enregistrer les encaissements des projets signés ; Commissions pour confirmer un versement déjà effectué ou annuler une commission due.
- Les trois états visibles regroupent les anciens statuts sans migration de leurs valeurs. Les anciens libellés internes restent privés.
- Les commissions restent calculées à 15 % des encaissements nets enregistrés, dans leur devise respective. Aucun paiement bancaire n'est déclenché automatiquement.

Vérification : compilation Next.js, TypeScript, ESLint et test API local avec un service Supabase simulé. L'exécution de la migration et le test avec les vrais comptes restent à effectuer sur le projet Supabase existant.
