# Quest RPA Automation - Complete Guide

## Overview

This project contains 4 automated RPA (Robotic Process Automation) quests using Node.js:

1. **Quest 1**: Windows RPA Crawling - Download academic PDFs from arXiv.org
2. **Quest 2**: PDF Merging - Combine multiple PDFs into a single document
3. **Quest 3**: PDF Translation - Convert Korean PDFs to English
4. **Quest 4**: Linux Web Crawling - Extract book data from books.toscrape.com

## System Requirements

- **Node.js**: 16 or higher ([Download](https://nodejs.org/))
- **npm**: Included with Node.js
- **OS**: Windows or Linux
- **Disk Space**: ~150MB for Chromium and dependencies
- **Internet**: Required for arXiv and translation API access

## Installation

### Quick Setup

```bash
npm install
```

This installs all required dependencies:

| Package | Purpose |
|---------|---------|
| `puppeteer` | Browser automation and web scraping |
| `pdf-lib` | PDF manipulation and creation |
| `pdfkit` | PDF document generation |
| `pdf-parse` | Extract text from PDF files |
| `axios` | HTTP client for API requests |
| `google-translate-api-x` | Translation API client |
| `dotenv` | Environment variable management |

### Prepare Input Files

For **Quest 3** (PDF Translation), place a Korean PDF in the `input/` folder:
```
input/
└── korean_document_clear.pdf    (your Korean PDF file)
```

## Running the Quests

### Individual Quests

#### Quest 1: Windows RPA Crawling
```bash
npm run quest1
```
- Launches a headless browser using Puppeteer
- Crawls arXiv.org for academic papers
- Downloads 2 real PDF files in parallel
- **Expected Runtime**: 3-5 seconds (max 16 seconds)
- **Output**: PDF files saved to `downloads/quest1/`

#### Quest 2: PDF Merging
```bash
npm run quest2
```
- Merges the 2 PDFs downloaded from Quest 1
- Creates a single combined PDF document
- **Expected Runtime**: 0.2-0.4 seconds (max 1 second)
- **Output**: `downloads/quest2/merged-output.pdf` (~69 pages)

#### Quest 3: Korean to English Translation
```bash
npm run quest3
```
- Reads the Korean PDF from `input/` folder
- Extracts text content using PDF parsing
- Translates to English via Google Translate API
- Generates a new PDF with translated text
- **Expected Runtime**: 0.6-1.5 seconds (max 5 seconds)
- **Output**: `downloads/quest3/translated-output.pdf`

#### Quest 4: Linux Web Crawling
```bash
npm run quest4
```
- Crawls books.toscrape.com using Puppeteer
- Extracts book data: title, price, rating, availability
- Exports data in JSON and CSV formats
- **Expected Runtime**: 3-4 seconds (max 10 seconds)
- **Output**: `downloads/quest4/crawled-data.json` and `crawled-data.csv` (20 items)

### Run All Quests

Execute all 4 quests in sequence with a banner and summary:
```bash
npm run demo
```

This command:
1. Cleans previous outputs
2. Displays a banner
3. Runs quest1 → quest2 → quest3 → quest4
4. Shows a summary report

**Expected Total Runtime**: ~9 seconds

Alternative command to run just the quests (without banner/summary):
```bash
npm run all
```

## Project Structure

```
RPA-QUEST/
├── package.json                    # Dependencies and scripts
├── README.md                        # This file
├── .gitignore                       # Git ignore rules
├── input/
│   └── korean_document_clear.pdf    # Input Korean PDF for Quest 3
├── quests/
│   ├── banner.js                    # Demo banner
│   ├── summary.js                   # Performance summary
│   ├── quest1-windows-crawl.js      # Quest 1: Download PDFs from arXiv
│   ├── quest2-pdf-merge.js          # Quest 2: Merge PDFs
│   ├── quest3-pdf-translation.js    # Quest 3: Translate Korean PDF
│   └── quest4-linux-crawl.js        # Quest 4: Scrape book data
└── downloads/                       # Output directory (auto-created)
    ├── quest1/                      # Downloaded PDFs from arXiv
    ├── quest2/                      # Merged PDF
    ├── quest3/                      # Translated PDF
    └── quest4/                      # Crawled book data (JSON + CSV)
```

## Customization

### Quest 1: Modify PDF Search and Download Count

```bash
# Download from a different search query
QUEST1_SEARCH_QUERY="machine learning" npm run quest1

# Change number of PDFs to download
QUEST1_MAX_DOWNLOADS=5 npm run quest1

# Combine options
QUEST1_SEARCH_QUERY="neural networks" QUEST1_MAX_DOWNLOADS=3 npm run quest1
```

### Quest 2: Merge Custom PDFs

Edit `quests/quest2-pdf-merge.js` to specify your own PDF paths.

### Quest 3: Use Different Korean PDF

Replace the file at `input/korean_document_clear.pdf`, or edit `quests/quest3-pdf-translation.js` to point to a different path.

### Quest 4: Crawl Different Website

```bash
QUEST4_TARGET_URL="https://example.com" npm run quest4
```

Edit `quests/quest4-linux-crawl.js` to customize the selectors and fields.

## Troubleshooting

### Puppeteer/Chromium Issues

**Clear npm cache and reinstall**:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Manual Chromium download**:
```bash
npx puppeteer install
```

**Skip Chromium download during installation**:
```bash
PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true npm install
npx puppeteer install
```

### Permission Issues on Linux

```bash
# Install with correct permissions
sudo npm install

# Or fix ownership
sudo chown -R $USER:$USER .
```

### Translation API Rate Limits

If you get rate limit errors on Quest 3:
- Wait a few minutes before running again
- Consider adding delays between translation batches in the code

## Performance Optimization

### Tips for Faster Execution

1. **Reduce Navigation Timeouts**: Change `waitUntil` from `'networkidle2'` to `'domcontentloaded'`
2. **Parallel Downloads**: Increase concurrent downloads in Quest 1
3. **Headless Mode**: Ensure Chromium runs headless for Quest 4
4. **Cache Files**: Avoid re-downloading if files already exist

### Example Optimization (Quest 1):
```javascript
// Faster page loads
await page.goto(url, {
  waitUntil: 'domcontentloaded',  // Loads faster than 'networkidle2'
  timeout: 15000
});
```

## Output Files

All results are saved in the `downloads/` directory:

- **Quest 1**: Academic PDFs from arXiv (2 files, real academic papers)
- **Quest 2**: `merged-output.pdf` (merged document, ~69 pages)
- **Quest 3**: `translated-output.pdf` (Korean text translated to English)
- **Quest 4**: `crawled-data.json` and `crawled-data.csv` (20 books with metadata)

## Real Data Sources

This project demonstrates RPA with real, publicly available data:

- **Quest 1**: [arXiv.org](https://arxiv.org/) - Free academic papers
- **Quest 2**: Uses PDFs from Quest 1
- **Quest 3**: [Google Translate API](https://cloud.google.com/translate) - Real translation service
- **Quest 4**: [books.toscrape.com](http://books.toscrape.com/) - Sample e-commerce website

## Performance Summary

| Quest | Expected Time | Max Target | Output |
|-------|----------------|-----------|--------|
| Quest 1 | 3-5 sec | 16 sec | 2 PDFs |
| Quest 2 | 0.2-0.4 sec | 1 sec | 1 PDF |
| Quest 3 | 0.6-1.5 sec | 5 sec | 1 PDF |
| Quest 4 | 3-4 sec | 10 sec | JSON + CSV |
| **Total** | **~9 sec** | N/A | **All outputs** |

## Support

For questions or issues, contact: recruiting@mufin.co.kr
