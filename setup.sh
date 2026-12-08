npm install --silent
python -c "import playwright,numpy" 2>/dev/null || pip install --break-system-packages playwright numpy
python -m playwright install chromium >/dev/null
which ffmpeg >/dev/null || (apt-get update && apt-get install -y ffmpeg)
npm install --silent --no-save @fontsource/anton @fontsource/archivo @fontsource/jetbrains-mono three esbuild
python -c "import piper" 2>/dev/null || pip install --break-system-packages piper-tts
if [ ! -d /tmp/voz/x ]; then mkdir -p /tmp/voz/x && curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-es_AR-daniela-high.tar.bz2 | tar xj -C /tmp/voz/x; fi
