#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="${ROOT_DIR}/app"
OUT_SWBN="${ROOT_DIR}/fennec-chromeos.swbn"

if [ ! -d "${APP_DIR}" ]; then
  echo "Error: no existe el directorio ${APP_DIR}" >&2
  exit 1
fi

TMP_DIR="$(mktemp -d)"
cleanup() {
  rm -rf "${TMP_DIR}"
}
trap cleanup EXIT

KEY_FILE="${SIGNING_KEY_FILE:-${ROOT_DIR}/signing-key.pem}"
if [ -n "${SIGNING_KEY:-}" ]; then
  KEY_FILE="${TMP_DIR}/signing-key.pem"
  printf '%s\n' "${SIGNING_KEY}" > "${KEY_FILE}"
  chmod 600 "${KEY_FILE}"
elif [ ! -f "${KEY_FILE}" ]; then
  echo "Error: define SIGNING_KEY (PEM) o SIGNING_KEY_FILE, o coloca signing-key.pem localmente (ignorado por git)." >&2
  exit 1
fi

BUNDLE_ID="$(node -e '
  import("node:fs").then(async ({ readFileSync }) => {
    const { WebBundleId, parsePemKey } = await import("wbn-sign");
    const key = parsePemKey(readFileSync(process.argv[1]));
    process.stdout.write(new WebBundleId(key).serialize());
  });
' "${KEY_FILE}")"

HEADERS_FILE="${TMP_DIR}/headers.json"
cat > "${HEADERS_FILE}" <<'JSON'
{
  "permissions-policy": "camera=*, clipboard-read=*, clipboard-write=*, controlled-frame=(self), cross-origin-isolated=(self), direct-sockets=(self), direct-sockets-multicast=(self), direct-sockets-private=(self), display-capture=(self), fullscreen=(self), geolocation=*, microphone=*, pointer-lock=(self)",
  "content-security-policy": "script-src 'self' 'wasm-unsafe-eval'; connect-src 'self' https: wss: blob: data:; require-trusted-types-for 'script'; frame-src 'self' https: blob: data:; img-src 'self' https: blob: data:; media-src 'self' https: blob: data:; font-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; default-src 'self'; frame-ancestors 'self'",
  "cross-origin-opener-policy": "same-origin",
  "cross-origin-embedder-policy": "credentialless",
  "cross-origin-resource-policy": "same-origin"
}
JSON

WBN_FILE="${TMP_DIR}/bundle.wbn"

"${ROOT_DIR}/node_modules/.bin/wbn" \
  --dir "${APP_DIR}" \
  --baseURL "isolated-app://${BUNDLE_ID}/" \
  --headerOverride "${HEADERS_FILE}" \
  --output "${WBN_FILE}"

"${ROOT_DIR}/node_modules/.bin/wbn-sign" sign "${WBN_FILE}" "${KEY_FILE}" \
  --web-bundle-id "${BUNDLE_ID}" \
  --output "${OUT_SWBN}"

echo "Bundle generado en ${OUT_SWBN} (ID: ${BUNDLE_ID})"
