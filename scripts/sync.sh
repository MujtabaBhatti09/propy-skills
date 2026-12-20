#!/usr/bin/env bash
# Copies each package's SKILL.md into skills/<package>/SKILL.md. Run from propy-skills/.
set -e
for p in rn-propy-wind rn-propy-motion rn-propy-components rn-propy-icons rn-propy-gsap \
         nui-propy-wind nui-propy-motion nui-propy-components nui-propy-icons; do
  mkdir -p "skills/$p" && cp "../$p/SKILL.md" "skills/$p/SKILL.md"
done
echo "synced"
