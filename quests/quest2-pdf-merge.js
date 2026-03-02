const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

const QUEST1_DIR = path.join(__dirname, '../downloads/quest1');
const DOWNLOADS_DIR = path.join(__dirname, '../downloads/quest2');

// Merge two PDF files into one
async function merge() {
  console.log('QUEST 2: PDF Merging');
  const startTime = Date.now();

  try {
    if (!fs.existsSync(DOWNLOADS_DIR)) {
      fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
    }

    // Check for PDFs from Quest 1
    if (!fs.existsSync(QUEST1_DIR)) {
      throw new Error('Quest 1 PDFs not found. Run Quest 1 first.');
    }

    // Get first two PDFs
    const files = fs.readdirSync(QUEST1_DIR).filter(f => !f.startsWith('.')).slice(0, 2);
    if (files.length < 2) {
      throw new Error(`Need 2 PDFs, found ${files.length}`);
    }

    const pathA = path.join(QUEST1_DIR, files[0]);
    const pathB = path.join(QUEST1_DIR, files[1]);

    console.log('\n--- Extraction Details ---');
    console.log(`Input PDF #1: ${files[0]}`);
    console.log(`Input PDF #2: ${files[1]}`);
    console.log('\nMerging process:');

    // Load and merge PDFs
    const pdfA = await PDFDocument.load(fs.readFileSync(pathA));
    const pdfB = await PDFDocument.load(fs.readFileSync(pathB));
    console.log(`- PDF #1 loaded: ${pdfA.getPageCount()} pages`);
    console.log(`- PDF #2 loaded: ${pdfB.getPageCount()} pages`);
    const mergedPdf = await PDFDocument.create();

    // Add all pages from first PDF
    const pagesA = await mergedPdf.copyPages(pdfA, pdfA.getPageIndices());
    pagesA.forEach(p => mergedPdf.addPage(p));
    console.log(`- Copied ${pagesA.length} pages from PDF #1`);

    // Add all pages from second PDF
    const pagesB = await mergedPdf.copyPages(pdfB, pdfB.getPageIndices());
    pagesB.forEach(p => mergedPdf.addPage(p));
    console.log(`- Copied ${pagesB.length} pages from PDF #2`);

    // Save merged PDF
    const outputPath = path.join(DOWNLOADS_DIR, 'merged-output.pdf');
    fs.writeFileSync(outputPath, await mergedPdf.save());
    console.log(`\n✓ Merged PDF created: ${mergedPdf.getPageCount()} total pages`);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\nQuest 2 completed in ${duration}s`);
    console.log('─'.repeat(70));

  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
}

if (require.main === module) {
  merge().catch(console.error);
}

module.exports = merge;
