# Quest RPA Automation - Complete Guide

## Overview
This project contains 4 quests for RPA (Robotic Process Automation) using Node.js:

1. **Quest 1**: Windows RPA Crawling - Extract PDFs from websites
2. **Quest 2**: PDF Merging - Combine multiple PDFs into one
3. **Quest 3**: PDF Translation - Convert Korean PDFs to English
4. **Quest 4**: Linux Web Crawling - Extract data from websites

## Requirements

- Node.js 16+ (https://nodejs.org/)
- npm (comes with Node.js)
- Windows or Linux OS
- Puppeteer (automatically downloads Chromium)

## Installation

1. **Install Dependencies**
```bash
npm install
```

This installs:
- `puppeteer` - Browser automation
- `pdf-lib` - PDF manipulation
- `pdfkit` - PDF generation
- `pdf-parse` - PDF text extraction
- `axios` - HTTP requests
- `google-translate-api-x` - Translation API

2. **Add Korean PDF (for Quest 3)**
Place your Korean PDF file in the `input/` folder as `korean_document_clear.pdf`

## Running Individual Quests

### Quest 1: Windows RPA Crawling
```bash
npm run quest1
```
- Launches browser with Puppeteer
- Crawls arXiv.org for academic PDFs
- Downloads 2 real PDF files in parallel
- **Target**: ≤16 seconds
- **Output**: Downloaded files in `downloads/quest1/`

### Quest 2: PDF Merging
```bash
npm run quest2
```
- Merges the 2 PDFs from Quest 1
- Combines them into one document
- **Target**: <1 second
- **Output**: `downloads/quest2/merged-output.pdf`

### Quest 3: Korean to English Translation
```bash
npm run quest3
```
- Reads Korean PDF from `input/` folder
- Extracts text from the PDF
- Translates to English using Google Translate API
- Generates new translated PDF
- **Target**: <5 seconds
- **Output**: `downloads/quest3/translated-output.pdf`

### Quest 4: Linux Web Crawling
```bash
npm run quest4
```
- Uses Puppeteer to crawl books.toscrape.com
- Extracts book data (title, price, rating, availability)
- Saves as JSON and CSV
- **Target**: <10 seconds
- **Output**: `downloads/quest4/crawled-data.json` and `.csv`

## Run All Quests

To run all 4 quests sequentially: and scripts
├── README.md                 # This file
├── .gitignore               # Git ignore rules
├── input/                   # Input files
│   └── korean_document_clear.pdf  # Korean PDF for translation
├── quests/
│   ├── quest1-windows-crawl.js      # Windows RPA (arXiv crawler)
│   ├── quest2-pdf-merge.js           # PDF merging
│   ├── quest3-pdf-translation.js     # PDF translation
│   └── quest4-linux-crawl.js         # Linux web crawling
└── downloads/               # Output directory (generated)
    ├── quest1/             # Downloaded PDFs from arXiv
    ├── quest2/             # Merged PDF
    ├── quest3/             # Translated PDF
    └── quest4/             # Crawled book data (JSON + CSV)     # This file
├── quests/
│   ├── quest1-windows-crawl.js      # Windows RPA
│   ├── quest2-pdf-merge.js           # PDF merging
│   ├── quest3-pdf-translation.js     # PDF translation
│   └── quest4-linux-crawl.js         # Linux crawling
├── downloads/               # Output directory
│   ├── quest1/             # Downloaded files
│   ├── quest2/             # Merged PDFs
│   ├── quest3/             # Translated PDFs
│   └── quest4/             # Crawled data
└── samples/                 # Sample input files
    ├── korean-sample.pdf
    ├── sample-10pages.pdf
    └── sample-3pages.pdf
```

## Customization

### Replace Sample Data
To use your own files:
Quest 1 - Change search query or download count:
```bash
# Set environment variables
QUEST1_SEARCH_QUERY="machine learning" npm run quest1
QUEST1_MAX_DOWNLOADS=5 npm run quest1
```

### Quest 3 - Use different Korean PDF:
Place your Korean PDF in `input/korean_document_clear.pdf`, or modify the path in quest3-pdf-translation.js

### Quest 4 - Change target website:
```bash
QUEST4_TARGET_URL="https://example.com" npm run quest4
## Performance Tips

### Optimize Crawling Speed:
1. Reduce timeouts (adjust `waitUntil` parameter)
2. Use headless mode for Quest 4
3. Parallelize multiple page requests
4. Cache downloaded files

### Example Optimization:
```javascript
// Faster navigation
await page.goto(url, {
  waitUntil: 'domcontentloaded',  // Instead of 'networkidle2'
  timeout: 15000
});
```

## Troubleshooting

### Puppeteer Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall packages
rm -rf node_modules
npm install
```

### Permission Issues on Linux
```bash
# Run with sudo
sudo npm install

# Or fix permissions
sudo chown -R $USER:$USER .
```

### Chromium Download Issues
```bash
# Set Puppeteer to skip download
PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true npm install

# Download manually
npx puppeteer install
```

## Output Files

All output files are saved in the `downloads/` directory:

- **Quest 1**: `downloads/quest1/` - Downloaded PDFs
- **Quest 2**: `downloads/quest2/merged-output.pdf` - Combined PDF
- **Quest 3**: `downloads/quest3/translated-output.pdf` - Translated PDF
- **Quest 4**: `downloads/quest4/crawled-data.json` - Extracted data

## Testing

To test all quests sequentially:
```bash
npm run quest1 && npm run quest2 && npm run quest3 && npm run quest4
```

## Dependencies Information

| Package | Purpose | Version |
|---------|---------|---------|*.pdf` - Real academic PDFs from arXiv
- **Quest 2**: `downloads/quest2/merged-output.pdf` - Combined PDF (~69 pages)
- **Quest 3**: `downloads/quest3/translated-output.pdf` - English translation
- **Quest 4**: `downloads/quest4/crawled-data.json` & `.csv` - Book data (20 items)

## Testing

To clean and run all quests:
```bash
npm run demo
```

To test individual quests:
```bash
npm run quest1  # Download PDFs from arXiv
npm run quest2  # Merge PDFs
npm run quest3  # Translate Korean PDF
npm run quest4  # Crawl book website
When adapting for actual use:
google-translate-api-x | Translation API | ^10.7.2 |
| dotenv | Environment variables | ^16.3.1 |

## Real Data Sources

This project uses real, public data sources:

1. **Quest 1**: arXiv.org - Academic papers repository
2. **Quest 2**: Uses PDFs from Quest 1
3. **Quest 3**: Google Translate API for real translation
4. **Quest 4**: books.toscrape.com - Sample e-commerce site

## Performance Targets

- **Quest 1**: ≤16 seconds (typically 3-5 seconds)
- **Quest 2**: <1 second (typically 0.2-0.4s)
- **Quest 3**: <5 seconds (typically 0.6-1.5s)
- **Quest 4**: <10 seconds (typically 3-4s)
- **Total Demo**: ~9 seconds for all 4 quests
## Support

For issues or questions, contact: recruiting@mufin.co.kr
