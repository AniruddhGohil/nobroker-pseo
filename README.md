# NoBroker pSEO Prototype — Mumbai Interior Designers

A fully functional programmatic SEO prototype for NoBroker's interior design vertical.

## 📁 Structure

```
index.html                          → Homepage (city selector)
mumbai/
  index.html                        → Mumbai city page (250 localities listed)
  malad/index.html                  → Malad locality page
  malad/home-interior-designers/    → Service sub-page
  malad/modular-kitchen-designers/
  malad/[6 more services]/
  goregaon/                         → Same structure
  andheri/
  bandra/
  powai/
  juhu/
assets/
  style.css                         → Shared styles
  data.js                           → Shared data
  components.js                     → Shared JS components
```

## 📊 Pages in This Prototype

| Level | Count |
|-------|-------|
| Homepage | 1 |
| City page (Mumbai) | 1 |
| Locality pages | 6 (Malad, Goregaon, Andheri, Bandra, Powai, Juhu) |
| Service sub-pages | 48 (6 localities × 8 services) |
| **Total** | **56 pages** |

## 🔗 URL Structure

Follows the pSEO URL template from the strategy doc:
```
/mumbai/{locality}/{service-slug}/
```

Examples:
- `/mumbai/andheri/home-interior-designers/`
- `/mumbai/bandra/luxury-interior-designers/`
- `/mumbai/powai/modular-kitchen-designers/`

## 🚀 Deploy to GitHub Pages

1. Push this folder to a GitHub repo
2. Go to Settings → Pages
3. Set source to `main` branch, root `/`
4. Your site will be live at `https://{username}.github.io/{repo-name}/`

## 📈 8 Service Categories

1. Home Interior Designers
2. Modular Kitchen Designers
3. Home Renovation Services
4. Turnkey Home Interior Services
5. Space-Saving Interior Solutions
6. Bathroom Interior Designers
7. Office Interior Designers
8. Luxury Interior Designers

## 🏙️ Localities Covered

- Malad (Livability: 74/100)
- Goregaon (Livability: 79/100)
- Andheri (Livability: 82/100)
- Bandra (Livability: 88/100)
- Powai (Livability: 85/100)
- Juhu (Livability: 86/100)

## ✨ Features

- ✅ Schema.org JSON-LD structured data
- ✅ Unique meta titles & descriptions per page
- ✅ Livability scores & neighbourhood profiles
- ✅ Cost tables with real locality-level pricing
- ✅ FAQ sections (accordion)
- ✅ Nearby locality interlinking
- ✅ Responsive design (mobile + desktop)
- ✅ NoBroker brand identity (navy + orange)
- ✅ Service-level sub-pages for each locality
- ✅ Breadcrumb navigation
- ✅ Static HTML — no server required

## 🔧 To Scale Further

Run the Python generators to add more cities/localities:
```bash
python3 generate_localities.py   # Add new localities
python3 generate_services.py     # Regenerate service pages
```
