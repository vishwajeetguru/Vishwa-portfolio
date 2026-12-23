"""Prepare supplied design artwork for web display (no originals committed)."""
from PIL import Image
from pathlib import Path
import sys
source=Path(sys.argv[1]) if len(sys.argv)>1 else Path("../portfolio-reference")
out=Path("public/scenes"); out.mkdir(parents=True,exist_ok=True)
panels=[((162,265,358,455),(988,335,1182,530)),((162,265,358,455),(988,335,1182,530)),((162,265,358,455),(988,335,1182,530)),((162,265,358,455),(988,335,1182,530))]
mobile=[(459,146,858,661),(550,286,827,661),(359,225,986,473),(437,146,984,374)]
for i in range(1,5):
 im=Image.open(next((source/f"chapter{i}").glob("*.png"))).convert("RGB")
 im.crop((67,146,1277,693)).save(out/f"chapter-{i:02}.webp",quality=88,method=6)
 im.crop(mobile[i-1]).save(out/f"chapter-{i:02}-mobile.webp",quality=87,method=6)
 for j,box in enumerate(panels[i-1]):
  im.crop(box).save(out/f"chapter-{i:02}-detail-{j+1}.webp",quality=89,method=6)
 if i==1: im.crop((134,81,181,129)).save(out/"portrait.webp",quality=94)
