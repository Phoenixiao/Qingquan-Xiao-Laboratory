# PDF Toolkit – Third-Party Dependencies

This project uses four third-party JavaScript files for PDF processing, PDF rendering, and file compression.

For local deployment, download the four files directly from the cdnjs URLs listed below and place them in the appropriate directory referenced by the HTML files.

## Required JavaScript Files

| File | Library | Version | Download |
|---|---|---|---|
| `pdf-lib.min.js` | PDF-lib | 1.17.1 | [Download](https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js) |
| `pdf.min.js` | PDF.js | 3.11.174 | [Download](https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js) |
| `pdf.worker.min.js` | PDF.js | 3.11.174 | [Download](https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js) |
| `jszip.min.js` | JSZip | 3.10.1 | [Download](https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js) |

## Installation

1. Download each of the four JavaScript files using the links above.
2. Place the files in the directory specified by the corresponding script references in the HTML files.
3. Keep the original filenames unchanged.
4. Ensure that all four files are accessible at their expected paths.

These local files are required for the corresponding PDF Toolkit features to function correctly when using locally hosted dependencies.

## Third-Party Project References

The four files originate from the following independent open-source projects:

1. **pdf-lib.min.js** — [PDF-lib](https://github.com/Hopding/pdf-lib)
2. **pdf.min.js** — [PDF.js](https://github.com/mozilla/pdf.js)
3. **pdf.worker.min.js** — [PDF.js](https://github.com/mozilla/pdf.js)
4. **jszip.min.js** — [JSZip](https://github.com/Stuk/jszip)

The download links above point to the corresponding files hosted on [cdnjs](https://cdnjs.com/).

## Licensing and Attribution

These libraries are third-party software developed and maintained independently by their respective authors and contributors. They are not original components of this project.

Each library remains subject to its own license and copyright terms. Please refer to the respective project repositories for licensing information and retain all applicable copyright and license notices when using or redistributing these files.
