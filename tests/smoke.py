"""Browser smoke test. Run with Python's Playwright package and Chromium installed."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright, expect

folder = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=folder))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
keys = ["ticket", "hook", "veil", "meteor", "bell", "whistle", "flower", "receiver", "stone", "scale", "boots", "paint"]

def fits(page, width):
    assert page.evaluate("document.documentElement.scrollWidth") <= width, page.url

with sync_playwright() as pw:
    chromium_path = os.environ.get("CHROMIUM")
    browser = pw.chromium.launch(executable_path=chromium_path)
    desktop = browser.new_context(viewport={"width":1280, "height":880}, accept_downloads=True)
    page = desktop.new_page()
    errors = []
    requests = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url))
    page.goto(url)
    expect(page.get_by_role("heading", level=1)).to_have_text("Museum of Almosts")
    page.keyboard.press("Tab")
    expect(page.get_by_text("Skip to exhibition")).to_be_focused()
    page.keyboard.press("Enter")
    expect(page.get_by_role("heading", level=1)).to_be_focused()
    page.get_by_role("link", name="Enter the museum").click()
    expect(page.get_by_role("heading", name="The Floor Plan")).to_be_focused()
    expect(page.get_by_text("0 / 4 objects seen")).to_have_count(3)
    page.get_by_role("link", name="Departures").click()
    expect(page.locator(".objects article")).to_have_count(4)
    page.get_by_role("link", name="Return Ticket, One-Way").click()
    page.get_by_role("button", name="Keep in my cabinet").click()
    expect(page.get_by_role("button", name="In your cabinet")).to_have_attribute("aria-pressed","true")
    page.get_by_role("link", name="Cabinet (1)").click()
    expect(page.get_by_role("heading", name="Your Cabinet")).to_be_focused()
    with page.expect_download() as download:
        page.get_by_role("button", name="Download labels").click()
    file = download.value.path().read_text(encoding="utf-8")
    assert "Return Ticket, One-Way" in file and "Mrs. Hales" in file
    assert "Whistle with a Seed" not in file
    page.reload()
    expect(page.get_by_role("link",name="Return Ticket, One-Way")).to_be_visible()
    page.get_by_role("link",name="Return Ticket, One-Way").click()
    page.get_by_role("button",name="In your cabinet").click()
    expect(page.get_by_role("link",name="Cabinet (0)")).to_be_visible()
    page.get_by_role("link",name="Next object").click()
    expect(page.get_by_role("heading",name="Hook for a Ferry")).to_be_focused()
    page.go_back()
    expect(page.get_by_role("heading",name="Return Ticket, One-Way")).to_be_visible()
    for key in keys:
        page.goto(url+"#object/"+key)
        expect(page.locator(".object-copy > p:not([class])")).to_have_count(2)
        fits(page, 1280)
    page.goto(url+"#exit")
    expect(page.get_by_text("12 / 12")).to_be_visible()
    expect(page.get_by_text("You have seen everything", exact=False)).to_be_visible()
    page.goto(url+"#object/__proto__")
    expect(page.get_by_role("heading",name="The Floor Plan")).to_be_visible()
    assert not errors, errors
    assert all(r.startswith(url) for r in requests)
    desktop.close()

    for width in [320,390,768]:
        context = browser.new_context(viewport={"width":width,"height":800}, has_touch=True, is_mobile=True)
        page = context.new_page()
        for fragment in ["entrance","floor","wing/signals", "object/flower","object/meteor","cabinet","exit"]:
            page.goto(url+"#"+fragment)
            fits(page,width)
            expect(page.get_by_role("heading",level=1)).to_be_visible()
        context.close()

    context = browser.new_context()
    context.add_init_script("Storage.prototype.setItem = () => { throw Error('unavailable'); };")
    page = context.new_page()
    page.goto(url+"#object/veil")
    page.get_by_role("button",name="Keep in my cabinet").click()
    expect(page.get_by_text("Changes only last until you reload.")).to_be_visible()
    page.goto(url+"#cabinet")
    expect(page.get_by_text("Browser storage is unavailable.",exact=False)).to_be_visible()
    context.close()

    page = browser.new_page()
    page.goto((folder/"index.html").as_uri())
    page.get_by_role("link",name="Enter the museum").click()
    expect(page.get_by_role("heading",name="The Floor Plan")).to_be_visible()
    browser.close()
server.shutdown()
print("Museum smoke passed: 12 exhibits, desktop+touch, keyboard, navigation, persistence, export, storage failure, file launch, no external requests.")
