#!/usr/bin/env bash
set -euo pipefail
mkdir -p public/images
base='https://images.unsplash.com'
fetch() { curl -fL --retry 2 "$2" -o "public/images/$1"; }
fetch hero-villa.jpg "$base/photo-1757356657991-c3fd6e2e812e?auto=format&fit=crop&w=2400&q=85"
fetch project-modern-home.jpg "$base/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
fetch project-residence.jpg "$base/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85"
fetch architecture-exterior.jpg "$base/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
fetch interior-living.jpg "$base/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
fetch interior-detail.jpg "$base/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85"
fetch landscape-pool.jpg "$base/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=85"
fetch architecture-detail.jpg "$base/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"
echo 'Downloaded placeholder images to public/images/'
