npm install --silent
python -c "import playwright,numpy" 2>/dev/null || pip install --break-system-packages playwright numpy
python -m playwright install chromium >/dev/null
which ffmpeg >/dev/null || (apt-get update && apt-get install -y ffmpeg)
