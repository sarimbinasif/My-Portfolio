# Sarim Asif | Portfolio

Personal portfolio of Sarim Asif, a Software Design Engineer working on backend services with Java, Spring Boot and Quarkus. It covers my experience, skills, education, projects and certifications.

## Built with

- React 18
- Vite 5
- CSS Modules
- ESLint

The layout adapts to phones, tablets and desktops.

## Run locally

Requires Node.js 18 or 20+ and npm.

```bash
git clone https://github.com/sarimbinasif/My-Portfolio.git
cd My-Portfolio
npm ci
npm run dev
```

Open the URL shown in the terminal, usually http://localhost:5173.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Update the content

Most content is stored as JSON in `src/data/`:

| File | Section |
|---|---|
| `experience.json` | Experience |
| `skills.json` | Skills |
| `history.json` | Education |
| `projects.json` | Projects |
| `certifications.json` | Certifications |

The introduction and resume link are in `src/components/Hero/Hero.jsx`, and the contact links are in `src/components/Contact/Contact.jsx`. Images are in `assets/`.

For projects, `imageSrc`, `demo` and `source` are optional. The card hides whichever ones are missing.

## Contact

- [LinkedIn](https://www.linkedin.com/in/sarim-asif-6a279a268/)
- [GitHub](https://github.com/sarimbinasif)
