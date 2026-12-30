# Bredan Nduko: portfolio

Live at [bredan-nduko.vercel.app](https://bredan-nduko.vercel.app). Built with TanStack Start, React, TypeScript and Tailwind CSS.

```sh
npm install
npm run dev
```

## Change the content

| To change                                | Edit                                                                                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Name, email, links, skills, work history | `src/data/profile.ts`                                                                                                                 |
| Your photo                               | Add it to `public/`, then set `photo` in `profile.ts`                                                                                 |
| Projects                                 | `src/data/projects.ts`                                                                                                                |
| Project screenshots                      | `public/work/`: `name.webp` (1440 x 900) and `name-sm.webp` (720 x 450)                                                               |
| A demo in `public/demo/`                 | `node scripts/add-demo.mjs <slug> <build folder>`, for example the `dist-demo` folder that `npm run build:demo` makes in that project |
| CV                                       | Replace `public/Bredan_Nduko_CV.pdf` and the two `public/cv-page-*.webp` previews                                                     |
| Colours                                  | The first block of `src/styles.css`                                                                                                   |

Before pushing, run `npm run format`, `npm run lint`, `npm run typecheck` and `npm run build`. Vercel deploys every push to `main`.
