const fs = require('fs');
const path = require('path');

const files = {
  'package.json': '{\n  "name": "iron-lock-security",\n  "private": true,\n  "version": "0.0.0",\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build",\n    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",\n    "preview": "vite preview"\n  },\n  "dependencies": {\n    "react": "^18.2.0",\n    "react-dom": "^18.2.0",\n    "react-router-dom": "^6.22.3"\n  },\n  "devDependencies": {\n    "@types/react": "^18.2.66",\n    "@types/react-dom": "^18.2.22",\n    "@vitejs/plugin-react": "^4.2.1",\n    "autoprefixer": "^10.4.19",\n    "eslint": "^8.57.0",\n    "eslint-plugin-react": "^7.34.1",\n    "eslint-plugin-react-hooks": "^4.6.0",\n    "eslint-plugin-react-refresh": "^0.4.6",\n    "postcss": "^8.4.38",\n    "tailwindcss": "^3.4.3",\n    "vite": "^5.2.0"\n  }\n}',
  'vite.config.js': 'import { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\n\nexport default defineConfig({\n  plugins: [react()],\n});',
  'tailwind.config.js': '/** @type {import("tailwindcss").Config} */\nexport default {\n  content: [\n    "./index.html",\n    "./src/**/*.{js,ts,jsx,tsx}",\n  ],\n  theme: {\n    extend: {},\n  },\n  plugins: [],\n};',
  'postcss.config.js': 'export default {\n  plugins: {\n    tailwindcss: {},\n    autoprefixer: {},\n  },\n};',
  '.gitignore': 'node_modules\ndist\ndist-ssr\n*.local\n.env\n.env.*\n.env.local\n.env.*.local\n.DS_Store',
  'index.html': '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Iron Lock Security</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.jsx"></script>\n  </body>\n</html>',
  'public/robots.txt': 'User-agent: *\nDisallow:',
  'public/favicon.ico': '',
  'src/index.css': '@tailwind base;\n@tailwind components;\n@tailwind utilities;',
  'src/main.jsx': 'import React from "react";\nimport ReactDOM from "react-dom/client";\nimport App from "./App.jsx";\nimport "./index.css";\n\nReactDOM.createRoot(document.getElementById("root")).render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>,\n);',
  'src/App.jsx': 'import React from "react";\nimport { BrowserRouter, Routes, Route } from "react-router-dom";\nimport Layout from "./components/layout/Layout";\nimport Home from "./pages/Home";\nimport About from "./pages/About";\nimport Services from "./pages/Services";\nimport Gallery from "./pages/Gallery";\nimport FAQ from "./pages/FAQ";\nimport Contact from "./pages/Contact";\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path="/" element={<Layout />}>\n          <Route index element={<Home />} />\n          <Route path="about" element={<About />} />\n          <Route path="services" element={<Services />} />\n          <Route path="gallery" element={<Gallery />} />\n          <Route path="faq" element={<FAQ />} />\n          <Route path="contact" element={<Contact />} />\n        </Route>\n      </Routes>\n    </BrowserRouter>\n  );\n}\n\nexport default App;',
  'src/data/siteData.js': 'export const siteData = {\n  name: "Iron Lock Security",\n  description: "Your trusted security partner."\n};'
};

const components = {
  'layout': ['Navbar', 'Footer', 'Layout'],
  'ui': ['GlowingButton', 'IsometricCard', 'SectionTitle', 'StatCounter'],
  'sections': ['Hero', 'AboutPreview', 'SecurityGrid', 'ManpowerGrid', 'StatsBar', 'Testimonials']
};
const pages = ['Home', 'About', 'Services', 'Gallery', 'FAQ', 'Contact'];

for (const [folder, comps] of Object.entries(components)) {
  for (const comp of comps) {
    if (comp === 'Layout') {
      files['src/components/layout/Layout.jsx'] = 'import React from "react";\nimport { Outlet } from "react-router-dom";\nimport Navbar from "./Navbar";\nimport Footer from "./Footer";\n\nconst Layout = () => {\n  return (\n    <div className="flex flex-col min-h-screen">\n      <Navbar />\n      <main className="flex-grow">\n        <Outlet />\n      </main>\n      <Footer />\n    </div>\n  );\n};\nexport default Layout;';
    } else {
      files['src/components/' + folder + '/' + comp + '.jsx'] = 'import React from "react";\n\nconst ' + comp + ' = () => {\n  return (\n    <div>' + comp + '</div>\n  );\n};\nexport default ' + comp + ';';
    }
  }
}

for (const page of pages) {
  if (page === 'Home') {
    files['src/pages/Home.jsx'] = 'import React from "react";\nimport Hero from "../components/sections/Hero";\nimport AboutPreview from "../components/sections/AboutPreview";\nimport SecurityGrid from "../components/sections/SecurityGrid";\nimport ManpowerGrid from "../components/sections/ManpowerGrid";\nimport StatsBar from "../components/sections/StatsBar";\nimport Testimonials from "../components/sections/Testimonials";\n\nconst Home = () => {\n  return (\n    <div>\n      <Hero />\n      <AboutPreview />\n      <SecurityGrid />\n      <ManpowerGrid />\n      <StatsBar />\n      <Testimonials />\n    </div>\n  );\n};\nexport default Home;';
  } else {
    files['src/pages/' + page + '.jsx'] = 'import React from "react";\n\nconst ' + page + ' = () => {\n  return (\n    <div>' + page + ' Page</div>\n  );\n};\nexport default ' + page + ';';
  }
}

for (const [filepath, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(__dirname, filepath), content);
}
console.log("Files created successfully");
