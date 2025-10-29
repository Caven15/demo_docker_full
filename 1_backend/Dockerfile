# étape 1 - Image de base
# 'slim' => version allégée, il me donnera pas d'outils inutile en plus 
FROM python:3.12-slim

# étape 2 - répertoire de travail : ou le code de notre application sera placé
WORKDIR /app

# étape 3 - copie des fichier nécéssaires

COPY requirements.txt .
COPY app.py .
# Jamais le placé dan un vrai déploiment public !!!
COPY .env . 

# étape 4 - installation des dépendances
# --no-cache-dir : empêche Docker de garder les fichiers temporaire pip
RUN pip install --no-cache-dir -r requirements.txt


# étape 5 - exposition du port flask
EXPOSE 5000

# étape 6 - commandes de lancement
CMD ["python", "app.py"]