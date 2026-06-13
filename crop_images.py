from PIL import Image
import os
import json

os.makedirs('src/assets/photos', exist_ok=True)

def crop_grid(img_path, prefix):
    img = Image.open(img_path)
    width, height = img.size
    cell_w = width // 2
    cell_h = height // 3
    count = 1
    for row in range(3):
        for col in range(2):
            left = col * cell_w
            upper = row * cell_h
            right = left + cell_w
            lower = upper + cell_h
            cropped = img.crop((left, upper, right, lower))
            cropped.save(f'src/assets/photos/{prefix}_{count}.png')
            count += 1

crop_grid('image.png', 'collage1')
crop_grid('image copy.png', 'collage2')

with open('story.txt', 'r') as f:
    text = f.read()

with open('src/data/story.json', 'w') as f:
    json.dump({"text": text}, f)
