#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/root/workspace/dashboard-nextjs"
IMAGE_NAME="dashboard-nextjs:latest"

echo "==> 1. ติดตั้ง k3s (ปิด traefik และ servicelb เพื่อไม่ให้ชน Caddy บนพอร์ต 443)"
if ! command -v k3s >/dev/null 2>&1; then
  curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC="server --disable traefik --disable servicelb" sh -
fi

echo "==> 2. ติดตั้ง Docker สำหรับ build image (หากยังไม่มี)"
if ! command -v docker >/dev/null 2>&1; then
  apt-get update && apt-get install -y docker.io
fi

echo "==> 3. Build Docker image: ${IMAGE_NAME}"
cd "${APP_DIR}"
docker build -t "${IMAGE_NAME}" .

echo "==> 4. Import image เข้า k3s containerd"
docker save "${IMAGE_NAME}" | k3s ctr images import -

echo "==> 5. Deploy Kubernetes manifests"
k3s kubectl apply -f k8s/namespace.yaml
k3s kubectl apply -f k8s/deployment.yaml
k3s kubectl apply -f k8s/service.yaml
k3s kubectl -n dashboard-nextjs rollout status deployment/dashboard-nextjs --timeout=120s

echo "==> 6. ผูกโดเมน uwsystem.duckdns.org ใน Caddy (ไม่กระทบบล็อก stayhopeful.duckdns.org)"
if ! grep -q "uwsystem.duckdns.org" /etc/caddy/Caddyfile; then
  cp /etc/caddy/Caddyfile "/etc/caddy/Caddyfile.bak.$(date +%Y%m%d%H%M%S)"
  printf '\n' >> /etc/caddy/Caddyfile
  cat "${APP_DIR}/k8s/Caddyfile.snippet" >> /etc/caddy/Caddyfile
  caddy validate --config /etc/caddy/Caddyfile
  systemctl reload caddy
fi

echo "==> ตรวจสอบสถานะ"
k3s kubectl -n dashboard-nextjs get pods,svc
curl -sI http://127.0.0.1:30080 | head -n 5
echo "เสร็จสิ้น! ทดสอบเปิด https://uwsystem.duckdns.org"
