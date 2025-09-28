import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  // Both the main frame and the iframe have a paragraph
  // with the same test ID - "sample-paragraph"
  const mainPageHtml = `
    <html>
      <head><title>Site 1</title></head>
      <body>
        <p data-testid="sample-paragraph">Sample paragraph with test ID - "sample-paragraph"</p>
        <iframe width="100%" height="100%" srcdoc="<html><head><title>Site 2</title></head><body><p data-testid='sample-paragraph'>Sample paragraph with test ID - 'sample-paragraph'</p></body></html>"></iframe>
      </body>
    </html>
  `;
  
  await page.goto(`data:text/html,${encodeURIComponent(mainPageHtml)}`);

  const iframe = page.frameLocator('iframe');

  // this highlights both paragraphs, should highlight only one?
  // the one in the main frame?
  await expect(page.getByTestId("sample-paragraph")).toBeVisible();
  // this highlights only the one in the iframe
  await expect(iframe.getByTestId("sample-paragraph")).toBeVisible();
});
