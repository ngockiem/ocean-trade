from pathlib import Path
import shutil
from PIL import Image, ImageOps

root_dir = Path(__file__).resolve().parent

IMAGE_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".tiff", ".tif", ".avif"
}

# Ánh xạ đuôi file sang định dạng lưu của Pillow
EXT_TO_PIL_FORMAT = {
    ".jpg": "JPEG",
    ".jpeg": "JPEG",
    ".png": "PNG",
    ".webp": "WEBP",
    ".gif": "GIF",
    ".bmp": "BMP",
    ".tiff": "TIFF",
    ".tif": "TIFF",
    ".avif": "AVIF",
}


def get_unique_destination(dest_path: Path) -> Path:
    if not dest_path.exists():
        return dest_path

    stem = dest_path.stem
    suffix = dest_path.suffix
    counter = 1
    while True:
        candidate = dest_path.with_name(f"{stem}_{counter}{suffix}")
        if not candidate.exists():
            return candidate
        counter += 1


def save_converted_image(src_file: Path, dest_file: Path, target_ext: str) -> None:
    """Đọc ảnh gốc, chuẩn hóa xoay EXIF và lưu đúng định dạng theo đuôi đích."""
    pil_format = EXT_TO_PIL_FORMAT.get(target_ext.lower(), "WEBP")

    with Image.open(src_file) as img:
        # Tự động xoay đúng chiều theo EXIF (tránh ảnh chụp dọc bị xoay ngang)
        img = ImageOps.exif_transpose(img)

        # JPEG không hỗ trợ kênh alpha (trong suốt) -> chuyển sang nền trắng trước khi lưu
        if pil_format == "JPEG":
            if img.mode in ("RGBA", "LA", "P"):
                background = Image.new("RGB", img.size, (255, 255, 255))
                alpha = img.convert("RGBA").split()[-1]
                background.paste(img.convert("RGBA"), mask=alpha)
                img = background
            elif img.mode != "RGB":
                img = img.convert("RGB")
        elif pil_format == "WEBP":
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if "A" in img.getbands() else "RGB")

        save_kwargs = {}
        if pil_format in ("JPEG", "WEBP"):
            save_kwargs["quality"] = 85
            if pil_format == "WEBP":
                save_kwargs["method"] = 4

        img.save(dest_file, format=pil_format, **save_kwargs)


def flatten_and_convert(base_dir: Path) -> None:
    subfolders = [p for p in base_dir.iterdir() if p.is_dir()]

    for folder in subfolders:
        folder_name = folder.name
        folder_path_obj = Path(folder_name)

        # Lấy tên và đuôi mục tiêu từ tên thư mục (vd: case_braces_after.jpg -> stem="case_braces_after", ext=".jpg")
        if folder_path_obj.suffix.lower() in EXT_TO_PIL_FORMAT:
            target_stem = folder_path_obj.stem
            target_ext = folder_path_obj.suffix.lower()
        else:
            target_stem = folder_name
            target_ext = ".webp"

        image_files = [
            f for f in folder.rglob("*")
            if f.is_file() and f.suffix.lower() in IMAGE_EXTENSIONS
        ]

        if not image_files:
            print(f"[Bỏ qua] Không tìm thấy file ảnh trong: {folder_name}")
            continue

        converted_count = 0
        for idx, img_file in enumerate(image_files):
            final_name = (
                f"{target_stem}{target_ext}"
                if idx == 0
                else f"{target_stem}_part{idx + 1}{target_ext}"
            )
            dest_file = get_unique_destination(base_dir / final_name)

            try:
                save_converted_image(img_file, dest_file, target_ext)
                print(f"[OK] {img_file.relative_to(base_dir)}  -->  {dest_file.name}")
                converted_count += 1
            except Exception as err:
                print(f"[Lỗi convert] {img_file.name}: {err}")

        # Chỉ xóa thư mục con khi đã convert thành công ít nhất 1 ảnh
        if converted_count > 0:
            try:
                shutil.rmtree(folder)
                print(f"[Đã xóa thư mục] {folder_name}\n")
            except Exception as err:
                print(f"[Lỗi xóa thư mục] {folder_name}: {err}\n")


if __name__ == "__main__":
    print(f"Đang xử lý tại: {root_dir}\n")
    flatten_and_convert(root_dir)
    print("Hoàn tất!")