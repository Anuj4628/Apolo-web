import os
import zipfile

dist_dir = os.path.abspath('dist')
zip_name = 'Apollo-Forge-Production-Ready.zip'

file_count = 0
with zipfile.ZipFile(zip_name, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for root, dirs, files in os.walk(dist_dir):
        # Skip nested zip files if any
        for fname in sorted(files):
            if fname.endswith('.zip'):
                continue
            full_path = os.path.join(root, fname)
            rel_path = os.path.relpath(full_path, dist_dir).replace('\\', '/')
            zf.write(full_path, rel_path)
            file_count += 1

zip_size_mb = os.path.getsize(zip_name) / (1024 * 1024)
print(f'Created {zip_name}: {file_count} files ({zip_size_mb:.2f} MB)')

# Inspect ZIP root and required production artifacts
with zipfile.ZipFile(zip_name, 'r') as zf:
    names = set(zf.namelist())
    root_files = sorted([n for n in names if '/' not in n])
    print('ZIP root entries:', root_files)
    required = ['.htaccess', 'index.html', '404.html', 'about.html', 'contact.html', 'certificate.html', 'get-quote.html', 'materials.html', 'product-materials.html', 'dimensions.html', 'robots.txt', 'sitemap.xml', 'logo/apollo-forge-and-fitting-logo.jpg', 'assets/Company Brochure.pdf']
    for r in required:
        assert r in names, f'Missing in ZIP: {r}'
    # Ensure no node_modules, dist prefix, or third-party PDFs leaked into ZIP
    bad = [n for n in names if n.startswith('dist/') or n.startswith('node_modules/') or 'dimension pdf' in n or 'Dimension SS' in n]
    assert not bad, f'Unexpected entries in ZIP: {bad[:5]}'
    corrupt = zf.testzip()
    assert corrupt is None, f'ZIP integrity check failed at: {corrupt}'

print('ZIP INTEGRITY AND ROOT STRUCTURE VERIFIED!')
