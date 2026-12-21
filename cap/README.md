This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Connexion du formulaire à Google Sheets

Le formulaire d'adhésion et de bénévolat envoie chaque inscription au webhook
`EXCEL_WEBHOOK_URL`. Pour utiliser la feuille CAP CONSCIENT, le script prêt à
déployer se trouve dans `google-apps-script/Code.gs`.

1. Dans Google Sheets, ouvrez **Extensions > Apps Script** et collez le contenu
   de `google-apps-script/Code.gs`.
2. Dans Apps Script, ouvrez **Paramètres du projet > Propriétés du script** et
   ajoutez `SPREADSHEET_ID` avec la valeur
   `1XSIBJf57eAv9NUhP82kf5XMZ7BwOxu5CuCllFyYtq7g`.
3. Ajoutez `WEBHOOK_SECRET` avec une longue valeur aléatoire. Gardez-la privée.
   Vous pouvez aussi définir `SHEET_NAME` avec le nom de l'onglet de destination ;
   sinon le premier onglet sera utilisé.
4. Cliquez sur **Déployer > Nouveau déploiement**, choisissez **Application Web**,
   réglez l'exécution sur votre compte et l'accès sur **Tout le monde**, puis
   autorisez l'accès à la feuille et copiez l'URL de l'application web.
5. Dans l'environnement du site (par exemple les variables du projet Vercel),
   définissez `EXCEL_WEBHOOK_URL` avec cette URL et `EXCEL_WEBHOOK_SECRET` avec
   la même valeur secrète que `WEBHOOK_SECRET`. Redéployez le site.

Le secret est transmis uniquement du serveur du site vers Apps Script. Ne le
mettez jamais dans une variable `NEXT_PUBLIC_*`. Le partage public de la feuille
n'est pas nécessaire : Apps Script s'exécute avec le compte qui a déployé
l'application web.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Gestion des annonces et actualités

Les annonces de l’agenda et du carrousel d’accueil, ainsi que les actualités,
sont stockées dans Supabase avec Prisma 7. Renseigner `DATABASE_URL`,
`DIRECT_URL`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `ADMIN_EMAIL`,
`ADMIN_PASSWORD` et `ADMIN_SESSION_SECRET` dans `.env` en local et dans les
variables d’environnement du serveur. Le certificat
`prisma/certs/prod-ca-2021.crt` vérifie les connexions TLS à la base.

L’interface du community manager est accessible sur `/publish`. Appliquer les
migrations avec `npm run db:migrate`. Le seed facultatif `npm run db:seed`
ajoute les contenus initiaux sans remplacer les contenus déjà présents. Les
images d’actualité sont envoyées au bucket public Supabase `actualites`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
