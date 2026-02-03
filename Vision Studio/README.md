# VISION STUDIO - Full Stack Project

Site web moderne pour l'agence VISION STUDIO - De l'idée à la réussite dans la tech.

## 🚀 Technologies

### Frontend
- **React 18** avec Vite
- **Tailwind CSS** pour le styling
- **Iconify** pour les icônes
- **Dark Mode** avec Context API

### Backend
- **Django 5.0**
- **Django REST Framework**
- **SQLite** (développement)
- **CORS Headers** pour l'API

## 📁 Structure du projet

```
Vision Studio/
├── frontend/               # Application React
│   ├── src/
│   │   ├── components/    # Composants React
│   │   ├── contexts/      # Context API (Theme)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/               # API Django
    ├── api/              # Application Django
    │   ├── models.py     # Modèles (Project, Contact, Service)
    │   ├── views.py      # ViewSets REST
    │   ├── serializers.py
    │   ├── urls.py
    │   └── admin.py
    ├── vision_studio/    # Configuration Django
    ├── manage.py
    └── requirements.txt
```

## 🛠️ Installation

### Backend (Django)

```powershell
# Aller dans le dossier backend
cd "c:\Users\HP\Desktop\Vision Studio\backend"

# Installer les dépendances
pip install -r requirements.txt

# Créer un superutilisateur pour l'admin
python manage.py createsuperuser

# Lancer le serveur Django
python manage.py runserver
```

L'API sera accessible sur `http://localhost:8000/api/`

### Frontend (React)

```powershell
# Aller dans le dossier frontend
cd "c:\Users\HP\Desktop\Vision Studio\frontend"

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur `http://localhost:5173/`

## 📊 API Endpoints

- `GET /api/` - Racine de l'API
- `GET /api/projects/` - Liste des projets
- `POST /api/projects/` - Créer un projet
- `GET /api/services/` - Liste des services
- `POST /api/contact/` - Soumettre le formulaire de contact
- `GET /api/contact/` - Liste des contacts (admin)

## 🎨 Fonctionnalités

✅ Design moderne et épuré
✅ Mode sombre / clair
✅ Responsive (mobile, tablet, desktop)
✅ Animations fluides
✅ Formulaire de contact connecté à l'API
✅ Portfolio dynamique depuis la base de données
✅ Interface d'administration Django
✅ API REST complète

## 📝 Ajout de projets

### Via l'interface Admin Django

1. Accéder à `http://localhost:8000/admin/`
2. Se connecter avec le superutilisateur
3. Aller dans "Projects"
4. Cliquer sur "Add Project"
5. Remplir les champs:
   - **Title**: Nom du projet
   - **Category**: Type de projet
   - **Description**: Description détaillée
   - **Icon**: Code Iconify (ex: `solar:chart-square-linear`)
   - **Technologies**: Liste des technologies utilisées
   - **Is featured**: Cocher pour mettre en avant

### Via l'API

```javascript
fetch('http://localhost:8000/api/projects/', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: "Mon Projet",
    category: "Application Web",
    description: "Description du projet",
    icon: "solar:code-square-linear",
    technologies: "React, Django, PostgreSQL",
    is_featured: true
  })
});
```

## 🔧 Configuration

### Variables d'environnement (recommandé pour production)

Créer un fichier `.env` dans le dossier backend:

```env
SECRET_KEY=votre-clé-secrète
DEBUG=False
ALLOWED_HOSTS=votre-domaine.com
DATABASE_URL=postgresql://user:password@localhost/dbname
```

### CORS

Les origines autorisées sont configurées dans `backend/vision_studio/settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",  # Frontend Vite
    "http://127.0.0.1:5173",
]
```

## 📱 Contact & Support

Pour toute question ou support, contactez VISION STUDIO.

## 📄 License

© 2026 VISION STUDIO. Tous droits réservés.
