from flask import Flask, jsonify
from flask_cors import CORS
import psycopg
from dotenv import load_dotenv
import os

# Charger le fichier .env
load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:4200"])

@app.route("/")
def home():
	return jsonify({"Message": "API Flask qui tourne en local avec psycopg"})

@app.route("/api/books")
def books():
	try:
		# Connexion PostgreSQL
		with psycopg.connect(
			host=os.getenv("DB_HOST"),
			dbname=os.getenv("POSTGRES_DB"),
			user=os.getenv("POSTGRES_USER"),
			password=os.getenv("POSTGRES_PASSWORD"),
			port=os.getenv("POSTGRES_PORT"),
		) as connect:

			with connect.cursor() as cursor:
				cursor.execute("SELECT title, author FROM books;")

				columns = [desc[0] for desc in cursor.description]
				rows = cursor.fetchall()
				book_list = [dict(zip(columns, row)) for row in rows]

		return jsonify(book_list)
	except Exception as e:
		print(f"❌ Erreur de connexion ou de requête : {e}")
		return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
	app.run(host="0.0.0.0", port=5000)
