import signal
import sys

from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def game():
    return render_template("game.html", edition="Python Edition")

def terminate(signal, frame):
    sys.exit(0)


if __name__ == "__main__":
    # Workaround for Flask not always respecting sigterm
    signal.signal(signal.SIGTERM, terminate)

    app.run(host='0.0.0.0', port=4242)