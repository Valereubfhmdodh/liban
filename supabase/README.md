# Configuration Supabase

## 1. Créer le schéma

Dans le tableau de bord Supabase, ouvrez **SQL Editor**, collez le contenu de
`migrations/20261218000000_initial_schema.sql`, puis exécutez-le une seule fois.
Cette migration crée les tables, les règles RLS, les buckets Storage et les
événements Realtime utilisés par l'application.

## 2. Configurer les URL d'authentification

Dans **Authentication → URL Configuration** :

- définissez l'URL du site local sur `http://localhost:3000` ;
- ajoutez `http://localhost:3000/auth/callback` dans les URL de redirection ;
- ajoutez l'URL de callback de production une fois le domaine connu.

La confirmation d'adresse e-mail peut rester activée. Après confirmation,
l'utilisateur est renvoyé vers l'application et sa session est créée.

## 3. Créer le premier administrateur

Inscrivez d'abord le compte voulu depuis l'application, puis exécutez dans SQL
Editor en remplaçant l'adresse :

```sql
update public.profiles as p
set role = 'ADMIN', updated_at = now()
from auth.users as u
where p.id = u.id
  and lower(u.email) = lower('adresse-admin@exemple.fr');
```

Le rôle n'est jamais accepté depuis le formulaire d'inscription. Les changements
de rôle et la suppression de comptes sont réservés aux administrateurs actifs.

## 4. Données locales

La migration ne copie pas les lignes de `data/permis.db` vers Supabase. Les
comptes de démonstration SQLite ne sont pas créés automatiquement ; inscrivez
les vrais utilisateurs dans Supabase Auth. Les nouvelles pièces jointes et les
avatars sont stockés dans les buckets `conversation-files` et `avatars`.

## 5. Flux d'authentification de l'application

- `app/connexion/page.tsx` envoie l'e-mail et le mot de passe à
  `POST /api/auth/login`. La route valide les données puis appelle
  `supabase.auth.signInWithPassword`; un compte suspendu est immédiatement
  déconnecté.
- `app/inscription/page.tsx` envoie les nouvelles inscriptions à
  `POST /api/auth/register`. Supabase Auth crée le compte et déclenche la
  création du profil via `handle_new_auth_user`; le rôle n'est pas fourni par
  le formulaire. Le lien de confirmation revient par
  `app/auth/callback/route.ts`, qui échange le code contre une session.
- `lib/supabase/server.ts` et `lib/supabase/client.ts` créent respectivement les
  clients Supabase serveur et navigateur avec `@supabase/ssr`. Les jetons de
  session sont conservés dans les cookies gérés par cette bibliothèque.
  `proxy.ts` actualise les claims et protège `/dashboard` et `/admin`;
  `lib/auth.ts` récupère ensuite l'utilisateur et son profil. Les règles RLS
  de la migration restent la frontière d'autorisation pour les données.
- Les mots de passe sont transmis à Supabase Auth pour authentification,
  inscription et réinitialisation (`app/api/auth/*`). L'application ne les
  enregistre pas dans `profiles`. `NEXT_PUBLIC_SUPABASE_URL` et
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` sont des paramètres publics; la
  sécurité des données repose notamment sur les politiques RLS. Ne placez
  jamais une clé `service_role` dans les variables `NEXT_PUBLIC_*`.
- La récupération passe par `resetPasswordForEmail`, puis par le callback et
  `updateUser` dans `/api/auth/reset-password`. La déconnexion appelle
  `supabase.auth.signOut` via `/api/auth/logout`.

## 6. Langue de l'interface

L'interface prend en charge le français (par défaut), le néerlandais, le danois
et l'allemand. Sans préférence enregistrée, `Accept-Language` détermine la
langue. Le sélecteur d'interface permet de choisir une langue fixe ou de revenir
au mode automatique; ce choix est conservé dans le cookie `site_locale`.
Les libellés éditables dans le CMS sont traduits lorsqu'ils ont une entrée dans
`lib/i18n.ts`; les nouveaux textes personnalisés nécessitent leurs propres
traductions. Les messages rédigés par les utilisateurs ou l'administration
restent dans leur langue d'origine.
