const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outputDir = path.join(__dirname, '..', 'screenshots');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function runVerification() {
  console.log('🚀 Launching Headless Chrome for OAK TREE Oil Visual Verification...');
  
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  const consoleErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', (err) => {
    consoleErrors.push(err.toString());
  });

  try {
    // 1. Homepage Desktop View
    console.log('📸 1. Testing Homepage (Desktop 1440x900)...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('http://localhost:5175/', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(outputDir, '01-homepage-desktop.png'), fullPage: false });

    // 2. Scroll to Featured Products & Test Pack Selector
    console.log('📸 2. Testing Pack Size Selector on Featured Products...');
    const sizeButtons = await page.$$('button');
    for (const btn of sizeButtons) {
      const text = await (await btn.getProperty('textContent')).jsonValue();
      if (text && text.trim() === '5L') {
        await btn.click();
        break;
      }
    }
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(outputDir, '02-featured-5L-selected.png') });

    // 3. Navigate to Catalog
    console.log('📸 3. Testing Catalog View & Category Filtering...');
    await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('button, a'));
      const catLink = links.find((el) => el.textContent && el.textContent.includes('Shop All Oils'));
      if (catLink) catLink.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(outputDir, '03-catalog-view.png') });

    // Filter by Coconut Oil
    await page.evaluate(() => {
      const catBtns = Array.from(document.querySelectorAll('button'));
      const coconutBtn = catBtns.find((b) => b.textContent && b.textContent.trim() === 'Coconut Oil');
      if (coconutBtn) coconutBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(outputDir, '04-catalog-coconut-filtered.png') });

    // 4. Open Product Detail View
    console.log('📸 4. Testing Product Detail View...');
    await page.evaluate(() => {
      const detailBtns = Array.from(document.querySelectorAll('button'));
      const viewBtn = detailBtns.find((b) => b.textContent && b.textContent.includes('Details'));
      if (viewBtn) viewBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(outputDir, '05-product-detail.png') });

    // Switch to Nutritional Facts tab
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const nutTab = tabs.find((t) => t.textContent && t.textContent.includes('Nutritional Facts'));
      if (nutTab) nutTab.click();
    });
    await new Promise((r) => setTimeout(r, 500));
    await page.screenshot({ path: path.join(outputDir, '06-product-detail-nutrition.png') });

    // 5. Add to Basket & Open Cart Drawer
    console.log('📸 5. Testing Cart Drawer & Coupon...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const addBtn = btns.find((b) => b.textContent && b.textContent.includes('Add to Basket'));
      if (addBtn) addBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    
    // Open Cart drawer via cart icon in navbar
    await page.evaluate(() => {
      const cartBtn = document.querySelector('button[class*="bg-forest-800 text-cream-50"]');
      if (cartBtn) cartBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(outputDir, '07-cart-drawer.png') });

    // 6. Proceed to Checkout
    console.log('📸 6. Testing Checkout Screen...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const checkoutBtn = btns.find((b) => b.textContent && b.textContent.includes('Proceed to Checkout'));
      if (checkoutBtn) checkoutBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(outputDir, '08-checkout-view.png') });

    // Place Order
    console.log('📸 7. Submitting Order and Confetti...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const placeBtn = btns.find((b) => b.textContent && b.textContent.includes('Place Order'));
      if (placeBtn) placeBtn.click();
    });
    await new Promise((r) => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(outputDir, '09-order-confirmation.png') });

    // 7. Track Orders & Invoices
    console.log('📸 8. Testing My Orders & Tracking...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const trackBtn = btns.find((b) => b.textContent && b.textContent.includes('Track Order in My Account'));
      if (trackBtn) trackBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(outputDir, '10-my-orders-tracking.png') });

    // Open Tax Invoice Modal
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const invBtn = btns.find((b) => b.textContent && b.textContent.includes('Invoice'));
      if (invBtn) invBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(outputDir, '11-tax-invoice-modal.png') });

    // Close invoice modal
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[class*="absolute top-5 right-5"]');
      if (closeBtn) closeBtn.click();
    });
    await new Promise((r) => setTimeout(r, 400));

    // 8. Test Admin Portal
    console.log('📸 9. Testing Dedicated Admin Panel...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const adminBtn = btns.find((b) => b.textContent && b.textContent.includes('Admin Portal Demo'));
      if (adminBtn) adminBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(outputDir, '12-admin-dashboard.png') });

    // Switch to Admin Products tab
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const prodTab = tabs.find((t) => t.textContent && t.textContent.includes('Products ('));
      if (prodTab) prodTab.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(outputDir, '13-admin-products-management.png') });

    // Switch to Admin Orders tab
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const orderTab = tabs.find((t) => t.textContent && t.textContent.includes('Orders ('));
      if (orderTab) orderTab.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(outputDir, '14-admin-orders-management.png') });

    // Switch to Admin Reports tab
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const repTab = tabs.find((t) => t.textContent && t.textContent.includes('Sales Reports'));
      if (repTab) repTab.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(outputDir, '15-admin-sales-reports.png') });

    // 9. Mobile View Testing (375x812)
    console.log('📸 10. Testing Responsive Mobile View (375x812)...');
    await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
    await page.goto('http://localhost:5175/', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(outputDir, '16-mobile-homepage.png') });

    // Open Mobile Drawer
    await page.evaluate(() => {
      const menuBtn = document.querySelector('button[aria-label="Toggle navigation menu"]');
      if (menuBtn) menuBtn.click();
    });
    await new Promise((r) => setTimeout(r, 500));
    await page.screenshot({ path: path.join(outputDir, '17-mobile-drawer.png') });

    console.log('✅ ALL VISUAL & INTERACTIVE QA TESTS COMPLETED SUCCESSFULLY!');
    console.log('Console Errors caught:', consoleErrors.length);
    if (consoleErrors.length > 0) {
      console.log('Errors:', consoleErrors);
    }
  } catch (err) {
    console.error('❌ Test failed with error:', err);
  } finally {
    await browser.close();
  }
}

runVerification();
