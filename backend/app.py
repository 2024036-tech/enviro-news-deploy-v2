from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from modules.pollution_scraper import PollutionScraper
import os

app = Flask(__name__, static_folder="../frontend/dist", static_url_path="/")
CORS(app)
scraper = PollutionScraper()

@app.route("/api/news")
def get_news():
    q = request.args.get("q", "")
    topic = request.args.get("topic", "")
    news = scraper.get_latest_news(q, topic)
    return jsonify(news)

@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_frontend(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, "index.html")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT",5000)), debug=True)
