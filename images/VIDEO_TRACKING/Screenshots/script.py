from PIL import Image
import os

# Chemins vers tes 4 images (à adapter selon où tu les as sauvegardées)
images_paths = [
    "frame_0.png",    # Haut-Gauche
    "frame_5.png",   # Haut-Droite
    "frame_10.png",   # Bas-Gauche
    "frame_15.png"    # Bas-Droite
]

# Vérifier que les fichiers existent
for path in images_paths:
    if not os.path.exists(path):
        print(f"⚠️ Fichier non trouvé: {path}")
        exit(1)

# Ouvrir les images
images = [Image.open(path).convert("RGB") for path in images_paths]

# Trouver les dimensions maximales pour uniformiser
max_width = max(img.width for img in images)
max_height = max(img.height for img in images)

print(f"Dimensions maximales: {max_width} x {max_height}")

# Redimensionner toutes les images à la même taille
images_resized = [img.resize((max_width, max_height), Image.LANCZOS) for img in images]

# Créer l'image finale (grille 2x2)
total_width = max_width * 2
total_height = max_height * 2
combined = Image.new('RGB', (total_width, total_height), color=(255, 255, 255))

# Coller les images
combined.paste(images_resized[0], (0, 0))                    # Haut-Gauche
combined.paste(images_resized[1], (max_width, 0))            # Haut-Droite
combined.paste(images_resized[2], (0, max_height))           # Bas-Gauche
combined.paste(images_resized[3], (max_width, max_height))   # Bas-Droite

# Sauvegarder
output_path = "cvat_frames_assembled.png"
combined.save(output_path, quality=95)
print(f"✅ Image assemblée avec succès: {output_path}")
print(f"Dimensions finales: {total_width} x {total_height}")