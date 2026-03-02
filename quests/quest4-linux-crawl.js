const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const DOWNLOADS_DIR = path.join(__dirname, '../downloads/quest4');
const TARGET_URL = process.env.QUEST4_TARGET_URL || 'https://books.toscrape.com/';

// Crawl website and extract structured data
async function crawl() {
  console.log('QUEST 4: Web Crawling');
  const startTime = Date.now();

  let browser;
  try {
    if (!fs.existsSync(DOWNLOADS_DIR)) {
      fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
    }

    // Launch browser with Linux compatibility options
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
    });

    const page = await browser.newPage();
    console.log(`Navigating to: ${TARGET_URL}`);
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 30000 });
    console.log('✓ Page loaded successfully');

    // Extract data from product pods on the page
    console.log('\n--- Extraction Details ---');
    console.log('Extracting product data...');
    const data = await page.evaluate(() => {
      const items = [];
      const pods = document.querySelectorAll('.product_pod');

      pods.forEach(pod => {
        items.push({
          title: pod.querySelector('h3 a')?.getAttribute('title') || 'N/A',
          price: pod.querySelector('.price_color')?.innerText || 'N/A',
          availability: pod.querySelector('.availability')?.innerText.trim() || 'N/A',
          rating: pod.querySelector('.star-rating')?.className.split(' ')[1] || 'N/A'
        });
      });
      return items;
    });

    if (data.length === 0) {
      throw new Error('No data extracted');
    }

    console.log(`✓ Extracted ${data.length} items`);
    console.log('\nSample extracted items:');
    data.slice(0, 3).forEach((item, i) => {
      console.log(`[${i + 1}] ${item.title}`);
      console.log(`    Price: ${item.price} | Rating: ${item.rating} | ${item.availability}`);
    });
    if (data.length > 3) {
      console.log(`... and ${data.length - 3} more items`);
    }

    console.log('\nSaving data...');
    // Save as JSON
    const jsonPath = path.join(DOWNLOADS_DIR, 'crawled-data.json');
    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2));

    // Save as CSV
    const csvPath = path.join(DOWNLOADS_DIR, 'crawled-data.csv');
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => Object.values(item).map(v => `"${v}"`).join(','));
    fs.writeFileSync(csvPath, [headers, ...rows].join('\n'));

    console.log(`✓ Saved JSON: ${data.length} items`);
    console.log(`✓ Saved CSV: ${data.length} items`);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\nQuest 4 completed in ${duration}s`);
    console.log('─'.repeat(70));

  } finally {
    if (browser) await browser.close();
  }
}

if (require.main === module) {
  crawl().catch(console.error);
}

module.exports = crawl;

