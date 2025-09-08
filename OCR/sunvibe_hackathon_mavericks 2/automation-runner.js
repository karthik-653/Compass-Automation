// automation-runner.js
const { chromium } = require('playwright');
const { runGMEWAutomation } = require('./tests/gmew-automation.spec.js');

async function runAutomation() {
  console.log('🤖 Starting GMEW Automation Runner...\n');
  
  const browser = await chromium.launch({ 
    headless: false, // Set to true for headless mode
    slowMo: 500 // Add delay between actions for visibility
  });
  
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  
  const page = await context.newPage();
  
  try {
    // Run the automation for each work item
    const workItemsToTest = [0, 1, 2]; // Test first 3 work items
    
    for (const itemIndex of workItemsToTest) {
      console.log(`\n📋 Testing work item at index ${itemIndex}...`);
      
      const result = await runGMEWAutomation(page, {
        selectWorkItemIndex: itemIndex,
        waitTime: 2000,
        logProgress: true
      });
      
      if (result.success) {
        console.log(`✅ Work item ${itemIndex} automation successful`);
      } else {
        console.log(`❌ Work item ${itemIndex} automation failed: ${result.message}`);
      }
      
      // Wait between tests
      await page.waitForTimeout(1000);
    }
    
  } catch (error) {
    console.error('💥 Automation runner failed:', error);
  } finally {
    await browser.close();
    console.log('\n🏁 Automation runner completed.');
  }
}

// Run if called directly
if (require.main === module) {
  runAutomation().catch(console.error);
}

module.exports = { runAutomation };
