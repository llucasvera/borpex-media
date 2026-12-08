npm install --silent
python -c "import playwright,numpy" 2>/dev/null || pip install --break-system-packages playwright numpy
python -m playwright install chromium >/dev/null
which ffmpeg >/dev/null || (apt-get update && apt-get install -y ffmpeg)
npm install --silent --no-save @fontsource/anton @fontsource/archivo @fontsource/jetbrains-mono three esbuild
python -c "import kokoro_onnx" 2>/dev/null || pip install --break-system-packages kokoro-onnx
mkdir -p /tmp/kk && for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -f /tmp/kk/$f ] || curl -sL -o /tmp/kk/$f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
