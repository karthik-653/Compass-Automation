# GMEW Application Automation

This project includes Playwright automation for the GMEW (Group Medical Electronic Workflow) application mock interface.

## Features Added

### UI Enhancements
- ✅ Added "Send to OCR" button in the Inventory section
- ✅ Button appears when document folder is expanded
- ✅ Mock OCR functionality with user feedback

### Automation Capabilities
- ✅ Navigate to InBasket section
- ✅ Select work items from the table
- ✅ Navigate to Inventory tab
- ✅ Expand document folders
- ✅ Click "Send to OCR" button
- ✅ Handle confirmation dialogs

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
npm install @playwright/test
```

### 2. Install Playwright Browsers
```bash
npx playwright install
```

### 3. Start the Application
```bash
npm start
```
The application will be available at http://localhost:3000

## Running Automation

### Option 1: Run Playwright Tests
```bash
# Run all tests headlessly
npm run test:e2e

# Run tests with UI mode
npm run test:e2e:ui

# Run tests in headed mode (visible browser)
npm run test:e2e:headed
```

### Option 2: Run Custom Automation Script
```bash
# Run the automation runner (opens browser visually)
npm run automation:run
```

### Option 3: Run Tests Directly
```bash
# Run specific test file
npx playwright test tests/gmew-automation.spec.js

# Run with browser visible
npx playwright test tests/gmew-automation.spec.js --headed

# Run with slow motion for debugging
npx playwright test tests/gmew-automation.spec.js --headed --slowMo=1000
```

## Automation Flow

The automation performs the following steps:

1. **Navigate to Application**: Opens the GMEW application URL
2. **Verify InBasket Tab**: Ensures the InBasket tab is active
3. **Load Work Items**: Waits for work items table to populate
4. **Select Work Item**: Clicks on a work item row (configurable index)
5. **Navigate to Inventory**: Clicks on the Inventory sub-tab
6. **Expand Document**: Clicks on the document folder to expand it
7. **Verify Components**: Checks that PDF file and Send to OCR button are visible
8. **Send to OCR**: Clicks the "Send to OCR" button
9. **Handle Dialog**: Accepts the confirmation dialog
10. **Complete**: Reports success

## Test Scenarios

### Basic Automation Test
- Tests the complete flow with the first work item
- Verifies all UI elements are present and functional

### Multiple Work Items Test
- Iterates through all available work items
- Tests the automation flow for each item

### Error Handling Test
- Tests edge cases like accessing inventory without selecting an item
- Verifies proper UI state management

## Customization

### Selecting Different Work Items
```javascript
// In automation-runner.js, modify this array:
const workItemsToTest = [0, 1, 2]; // Test items at index 0, 1, and 2
```

### Adjusting Wait Times
```javascript
// In the automation function calls:
const result = await runGMEWAutomation(page, {
  selectWorkItemIndex: 0,
  waitTime: 2000, // Adjust wait time in milliseconds
  logProgress: true
});
```

### Running Headless
```javascript
// In automation-runner.js:
const browser = await chromium.launch({ 
  headless: true, // Change to true for headless mode
  slowMo: 500
});
```

## Debugging

### View Test Results
After running tests, view the HTML report:
```bash
npx playwright show-report
```

### Debug Mode
Run tests in debug mode:
```bash
npx playwright test --debug
```

### Screenshots and Videos
Failed tests automatically capture:
- Screenshots on failure
- Videos of failed test runs
- Traces for debugging

## OCR Integration

The current implementation includes a mock OCR function. To integrate with a real OCR service:

1. Replace the `sendToOCR` function in `GMEWMockApp.jsx`
2. Add API endpoint for OCR processing
3. Update the automation to handle actual OCR responses

Example real implementation:
```javascript
const sendToOCR = async (confirmNumber) => {
  try {
    const response = await fetch('/api/ocr/process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        confirmNumber, 
        documentType: 'pdf',
        documentPath: `/documents/${confirmNumber}.pdf`
      })
    });
    
    const result = await response.json();
    alert(`OCR processing initiated for ${confirmNumber}. Job ID: ${result.jobId}`);
  } catch (error) {
    alert(`OCR processing failed: ${error.message}`);
  }
};
```

## File Structure

```
gwew/
├── src/
│   ├── GMEWMockApp.jsx      # Main application with Send to OCR button
│   └── styles.css           # Styles including OCR button styles
├── tests/
│   └── gmew-automation.spec.js  # Playwright test suite
├── automation-runner.js    # Standalone automation runner
├── playwright.config.js    # Playwright configuration
└── package.json           # Updated with automation scripts
```

## Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   - Change the port in package.json start script
   - Update the baseURL in playwright.config.js

2. **Timeouts during automation**
   - Increase timeout values in test files
   - Check network conditions
   - Ensure application is fully loaded

3. **Element not found errors**
   - Verify selectors in the test files
   - Check if UI has changed
   - Use playwright inspector for debugging

### Getting Help

Run the automation in headed mode to see what's happening:
```bash
npm run test:e2e:headed
```

Use the Playwright Inspector:
```bash
npx playwright test --debug
```
