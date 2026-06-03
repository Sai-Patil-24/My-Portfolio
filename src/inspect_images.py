import os
try:
    from PIL import Image
    has_pil = True
except ImportError:
    has_pil = False

public_dir = r"c:\Users\Lenovo\OneDrive\Desktop\PROJECTS\PERSONAL PORTFOLIO\public\Images"
out_path = r"c:\Users\Lenovo\OneDrive\Desktop\PROJECTS\PERSONAL PORTFOLIO\src\images_report.txt"

with open(out_path, 'w', encoding='utf-8') as out:
    out.write(f"PIL Available: {has_pil}\n")
    if not os.path.exists(public_dir):
        out.write("Public dir not found\n")
        exit()
    
    files = os.listdir(public_dir)
    out.write(f"Total files in public: {len(files)}\n\n")
    for f in sorted(files):
        fpath = os.path.join(public_dir, f)
        if os.path.isdir(fpath):
            out.write(f"[DIR] {f}\n")
            continue
        
        size_kb = os.path.getsize(fpath) / 1024
        out.write(f"{f} - Size: {size_kb:.2f} KB\n")
        if has_pil and f.lower().endswith(('.png', '.jpg', '.jpeg', '.gif')):
            try:
                img = Image.open(fpath)
                out.write(f"  Dimensions: {img.size} | Format: {img.format} | Mode: {img.mode}\n")
            except Exception as e:
                out.write(f"  Error opening: {str(e)}\n")
        out.write("-" * 40 + "\n")
