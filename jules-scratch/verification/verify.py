import os
from playwright.sync_api import sync_playwright, Page, expect

def test_homepage(page: Page):
    # Get the absolute path to the index.html file
    file_path = os.path.abspath('index.html')
    page.goto(f'file://{file_path}')

    # Wait for the products to be loaded
    expect(page.locator(".product")).to_have_count(3)

    # Check for the title
    expect(page).to_have_title("فروشگاه آنلاین")

    # Take a screenshot
    page.screenshot(path="jules-scratch/verification/verification.png")

# It's good practice to run the test within a main guard
if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        test_homepage(page)
        browser.close()