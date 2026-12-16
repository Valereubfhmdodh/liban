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
