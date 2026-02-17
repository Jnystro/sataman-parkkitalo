from flask import Flask, render_template, request, redirect, url_for
from flask_babel import Babel

app = Flask(__name__)

# --- KIELIASETUKSET ---
app.config["BABEL_DEFAULT_LOCALE"] = "fi"
app.config["BABEL_SUPPORTED_LOCALES"] = ["fi", "en"]

def get_locale():
    # valitaan kieli URL-parametrilla: ?lang=fi tai ?lang=en
    return request.args.get("lang") or "fi"

# Flask-Babel 4.x: locale selector annetaan täällä
babel = Babel(app, locale_selector=get_locale)

# --- REITIT ---
@app.route("/")
def index():
    return render_template("index.html")

@app.route("/set-language/<lang>")
def set_language(lang):
    return redirect(url_for("index", lang=lang))

if __name__ == "__main__":
    app.run(debug=True)