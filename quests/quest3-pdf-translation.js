const fs = require('fs');
const path = require('path');
const PDFParser = require('pdf-parse');
const PDFKit = require('pdfkit');
const translate = require('google-translate-api-x');

const DOWNLOADS_DIR = path.join(__dirname, '../downloads/quest3');
const KOREAN_PDF = path.join(__dirname, '../input/korean_document_clear.pdf');

// Translate Korean PDF to English
async function translate_pdf() {
  console.log('QUEST 3: Korean to English Translation');
  const startTime = Date.now();

  try {
    if (!fs.existsSync(DOWNLOADS_DIR)) {
      fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
    }

    if (!fs.existsSync(KOREAN_PDF)) {
      throw new Error(`Korean PDF not found at: ${KOREAN_PDF}`);
    }

    console.log(`Processing: ${path.basename(KOREAN_PDF)}`);
    console.log('\n--- Extraction Details ---');

    const dataBuffer = fs.readFileSync(KOREAN_PDF);
    const data = await PDFParser(dataBuffer);
    const extractedText = data.text.trim();

    if (!extractedText || extractedText.length < 10) {
      throw new Error('Failed to extract text from PDF');
    }

    console.log(`- Extracted text length: ${extractedText.length} characters`);
    console.log(`- Korean text preview: ${extractedText.substring(0, 50)}...`);
    console.log(`- Number of pages: ${data.numpages}`);

    console.log('\nTranslating Korean to English...');
    const res = await translate.translate(extractedText.substring(0, 3000), { to: 'en', from: 'ko' });
    const translatedText = typeof res === 'string' ? res : (res.text || res[0]);

    if (!translatedText || translatedText.length < 10) {
      throw new Error('Translation failed');
    }

    console.log(`✓ Translation completed: ${translatedText.length} characters`);
    console.log(`- English text preview: ${translatedText.substring(0, 50)}...`);

    console.log('\nCreating output PDF...');
    const outputPath = path.join(DOWNLOADS_DIR, 'translated-output.pdf');

    await new Promise((resolve, reject) => {
      const doc = new PDFKit();
      const writeStream = fs.createWriteStream(outputPath);
      doc.pipe(writeStream);

      // Document title
      doc.fontSize(16).font('Helvetica-Bold').text('TRANSLATED DOCUMENT', 50, 50);
      doc.fontSize(11).font('Helvetica').fill('#666').text('Korean to English', 50, 75);
      doc.moveTo(50, 95).lineTo(550, 95).stroke();

      // Translate header
      doc.fontSize(11).font('Helvetica').fill('#666').text('Korean to English', 50, 75);
      doc.fontSize(11).fill('#000').font('Helvetica').text(translatedText.replace(/\n/g, ' '), 50, 115, {
        width: 500,
        align: 'left',
        lineGap: 6
      });

      // Line separator
      doc.moveTo(50, 95).lineTo(550, 95).stroke();
      doc.end();
      writeStream.on('finish', resolve);
      writeStream.on('error', reject);
    });

    console.log(`✓ Translated PDF created: ${path.basename(outputPath)}`);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\nQuest 3 completed in ${duration}s`);
    console.log('─'.repeat(70));

  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
}
/*******  94809c43-c750-4ad0-b0c1-fb5a302a6a77  *******/

if (require.main === module) {
  translate_pdf().catch(console.error);
}

module.exports = translate_pdf;
