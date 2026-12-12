# Deploy BriefReady to Vercel

1. Use Node.js 22 locally. Run npm install, npm test, npm run typecheck and npm run build. Commit source files and the generated package-lock.json to the repository you will deploy.
2. Create a Vercel project and import that repository. Select the BriefReady directory as the Root Directory if the repository contains a parent folder.
3. Choose the Next.js framework preset and Node.js 22.x. Keep the standard Next.js output settings. The build command is npm run build. With a committed lockfile, npm ci is suitable as the install command.
4. Deploy a preview. Open it over HTTPS, analyse a request with both required and optional items, apply a clarification, inspect evidence, edit a brief and test its exports. Check mobile width, theme switching and keyboard focus.
5. Promote the verified deployment to production. Use the deployment history to roll back if a later version fails.

The application needs no environment variables, secrets, provisioned database or external inference service. The analysis route requires a Node.js server runtime. Use Vercel's Next.js integration. Configure platform traffic controls for your expected usage before inviting a large public audience.

References: [Vercel Next.js documentation](https://vercel.com/docs/frameworks/full-stack/nextjs) and [Next.js installation](https://nextjs.org/docs/app/getting-started/installation).
