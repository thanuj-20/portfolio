from PIL import Image, ImageDraw

# Load the original image
img = Image.open(r'e:\Portfolio\src\assets\thanuj.jpg')

# Resize to a square (512x512 for good quality favicon)
size = 512
img = img.resize((size, size), Image.Resampling.LANCZOS)

# Create a circular mask
mask = Image.new('L', (size, size), 0)
draw = ImageDraw.Draw(mask)
draw.ellipse((0, 0, size, size), fill=255)

# Apply the circular mask
output = Image.new('RGBA', (size, size), (0, 0, 0, 0))
output.paste(img, (0, 0))
output.putalpha(mask)

# Save as PNG with transparency
output.save(r'e:\Portfolio\public\thanuj-icon.png')
print('Circular favicon created successfully!')
