FROM node:22-alpine AS build

WORKDIR /app/frontAngular

# On copie uniquement les fichier de dépendances
# Cela permet a Docker de reutiliser le cache si le code n'as pas changé
COPY package*.json ./


# Installation des dédendance Angular
RUN npm install

# On copier maintenant le reste du projet (html, ts, ect...)
COPY . .

# Compilation du projet Angular
# dossier de sortie : dist/frontAngular/....
RUN npm run build

# On vérifie le contenus que nous avons généré en build
RUN ls -R /app/frontAngular/dist/frontAngular/browser


FROM nginx:latest

# Copie du résultat du build angular dans le dossier Nginx
COPY --from=build /app/frontAngular/dist/frontAngular/browser /usr/share/nginx/html

# exposition d port http (nginx ecoute par défault le 80)
EXPOSE 80

# lancement de nginx
CMD ["nginx", "-g", "daemon off;"]

