"""Save the Goodreads currently-reading shelf to _data/reading.json."""
import json
import os
import sys
import urllib.request
import xml.etree.ElementTree as ET

def parse(xml):
    channel = ET.fromstring(xml).find("channel")
    if channel is None:
        sys.exit("Not an RSS feed; keeping the old list.")
    def text(item, tag):
        return (item.findtext(tag) or "").strip()
    return [
        {
            "title": text(item, "title"),
            "author": text(item, "author_name"),
            "cover": text(item, "book_medium_image_url"),
            "link": "https://www.goodreads.com/book/show/" + text(item, "book_id"),
        }
        for item in channel.findall("item")
    ]

if __name__ == "__main__":
    user = os.environ["GOODREADS_USER_ID"]
    url = f"https://www.goodreads.com/review/list_rss/{user}?shelf=currently-reading"
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        books = parse(response.read())
    with open("_data/reading.json", "w", encoding="utf-8") as f:
        json.dump(books, f, indent=2, ensure_ascii=False)
        f.write("\n")
