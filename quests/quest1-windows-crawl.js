const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

const DOWNLOADS_DIR = path.join(__dirname, '../downloads/quest1');
const BASE_URL = 'https://arxiv.org/';
const SEARCH_QUERY = process.env.QUEST1_SEARCH_QUERY || 'artificial intelligence';
const MAX_DOWNLOADS = Number(process.env.QUEST1_MAX_DOWNLOADS || 2);

// Download a single PDF from URL to local directory
async function downloadPdf(url, outputDir, index) {
  const parsedUrl = new URL(url);
  let fileName = path.basename(parsedUrl.pathname) || `file_${index + 1}.pdf`;
  if (!fileName.endsWith('.pdf')) fileName += '.pdf';
  
  const outputPath = path.join(outputDir, fileName);

  const response = await axios.get(url, {
    responseType: 'arraybuffer',
    timeout: 15000,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    }
  });

  fs.writeFileSync(outputPath, response.data);
  return outputPath;
}

// Main crawling function
async function crawl() {
  console.log('QUEST 1: Windows RPA - PDF Extraction');
  const startTime = Date.now();

  let browser;
  try {
    if (!fs.existsSync(DOWNLOADS_DIR)) {
      fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
    }

    // Launch browser with performance optimizations
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
    });

    const page = await browser.newPage();
    
    // Block unnecessary resources to speed up navigation
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      if (['image', 'font', 'media'].includes(req.resourceType())) {
        req.abort();
      } else {
        req.continue();
      }
    });

    console.log(`Navigating to ${BASE_URL}`);
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 20000 });

    // Search for topic and navigate to results
    console.log(`Searching for: ${SEARCH_QUERY}`);
    await page.type('input[name="query"]', SEARCH_QUERY);
    await Promise.all([
      page.keyboard.press('Enter'),
      page.waitForNavigation({ waitUntil: 'domcontentloaded' })
    ]);

    // Extract PDF links from search results
    const pdfLinks = await page.evaluate(() => {
      const links = [];
      document.querySelectorAll('a[href*="/pdf/"]').forEach(a => {
        links.push({
          url: a.href,
          title: a.closest('li')?.querySelector('.list-title')?.innerText || 'result'
        });
      });
      return links.slice(0, 5);
    });

    if (pdfLinks.length === 0) {
      throw new Error('No PDF links found');
    }

    console.log(`Found ${pdfLinks.length} PDFs on arXiv.org`);
    console.log('\n--- Extraction Details ---');
    pdfLinks.slice(0, MAX_DOWNLOADS).forEach((link, i) => {
      const title = link.title.trim().substring(0, 60);
      console.log(`[${i + 1}] ${title}...`);
      console.log(`    URL: ${link.url}`);
    });
    console.log(`\nDownloading ${MAX_DOWNLOADS} PDFs in parallel...`);

    // Download PDFs in parallel for speed
    const downloads = pdfLinks.slice(0, MAX_DOWNLOADS).map((link, i) =>
      downloadPdf(link.url, DOWNLOADS_DIR, i)
        .then(p => {
          const size = (fs.statSync(p).size / 1024).toFixed(2);
          console.log(`✓ Downloaded: ${path.basename(p)} (${size} KB)`);
        })
        .catch(err => console.error(`✗ Failed: ${err.message}`))
    );

    await Promise.all(downloads);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\nQuest 1 completed in ${duration}s (target: ≤16s)`);
    console.log('─'.repeat(70));

  } finally {
    if (browser) await browser.close();
  }
}

if (require.main === module) {
  crawl().catch(console.error);
}

module.exports = crawl;

