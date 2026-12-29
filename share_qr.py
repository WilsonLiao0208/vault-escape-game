"""Used by 分享給同學.bat.

Waits for the Cloudflare quick-tunnel link in the log, makes a QR code for it,
puts the link and QR code into the slides (the Chinese and English decks in the
folder above this one) and opens a page with a large QR code for the class.

    python share_qr.py <cloudflared log file>
    python share_qr.py --url <fixed link>      (skip the tunnel, just write this link)
"""
import base64, io, json, os, re, sys, tempfile, time, urllib.request, zipfile, html

import qrcode

HERE = os.path.dirname(os.path.abspath(__file__))
DECKS = [os.path.join(os.path.dirname(HERE), f) for f in ("金庫大逃脫_簡報.pptx", "金庫大逃脫_簡報_英文版.pptx", "金庫大逃脫_期末報告.pptx", "金庫大逃脫_期末報告_英文版.pptx")]
LAST = os.path.join(HERE, ".share_url")          # the link now written in the slides
PLACEHOLDERS = ["（執行「分享給同學.bat」後自動產生網址）", "(Run 分享給同學.bat to create the link)"]
OLD_LINK = re.compile(r"https://[a-z0-9-]+\.trycloudflare\.com")
QR_ALT = "分享 QR 碼"                              # alt text of the QR pictures in the slides


def wait_for_link(log, seconds=90):
    pat = re.compile(r"https://[a-z0-9-]+\.trycloudflare\.com")
    end = time.time() + seconds
    while time.time() < end:
        try:
            m = pat.search(open(log, encoding="utf-8", errors="ignore").read())
            if m:
                return m.group(0)
        except OSError:
            pass
        time.sleep(1)
    return None


def qr_png(url):
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=20, border=4)
    q.add_data(url)
    q.make(fit=True)
    buf = io.BytesIO()
    q.make_image(fill_color="black", back_color="white").save(buf, format="PNG")
    return buf.getvalue()


def link_ready(url):
    """True once Cloudflare's DNS knows the new address."""
    host = url.split("//", 1)[1]
    req = urllib.request.Request(
        "https://cloudflare-dns.com/dns-query?type=A&name=" + host,
        headers={"accept": "application/dns-json"})
    try:
        with urllib.request.urlopen(req, timeout=8) as r:
            d = json.load(r)
        return d.get("Status") == 0 and bool(d.get("Answer"))
    except Exception:
        return False


def update_slides(url, png):
    msgs = [update_deck(path, url, png) for path in DECKS]
    open(LAST, "w", encoding="utf-8").write(url)
    return "\n  ".join(msgs)


def update_deck(PPTX, url, png):
    name = os.path.basename(PPTX)
    if not os.path.exists(PPTX):
        return f"找不到「{name}」，略過。"
    old = open(LAST, encoding="utf-8").read().strip() if os.path.exists(LAST) else PLACEHOLDERS[0]
    zin = zipfile.ZipFile(PPTX)
    names = zin.namelist()
    data = {n: zin.read(n) for n in names}
    zin.close()
    qr_media = set()
    for n in names:
        if not re.fullmatch(r"ppt/slides/slide\d+\.xml", n):
            continue
        x = data[n].decode("utf-8")
        if QR_ALT not in x:
            continue
        x = x.replace(html.escape(old, quote=False), url)
        for ph in PLACEHOLDERS:
            x = x.replace(html.escape(ph, quote=False), url)
        x = OLD_LINK.sub(url, x)
        data[n] = x.encode("utf-8")
        # find the picture with the QR alt text and the media file it points to
        rels = data[n.replace("slides/", "slides/_rels/") + ".rels"].decode("utf-8")
        for rid in re.findall(r'descr="' + QR_ALT + r'[^"]*".*?r:embed="(rId\d+)"', x, flags=re.S):
            t = re.search(r'Id="' + rid + r'"[^>]*Target="\.\./media/([^"]+)"', rels) or \
                re.search(r'Target="\.\./media/([^"]+)"[^>]*Id="' + rid + r'"', rels)
            if t:
                qr_media.add("ppt/media/" + t.group(1))
    for m in qr_media:
        data[m] = png
    tmp = PPTX + ".tmp"
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as z:
        for n in names:
            z.writestr(n, data[n])
    try:
        os.replace(tmp, PPTX)
    except PermissionError:
        os.remove(tmp)
        return f"「{name}」正在 PowerPoint 裡開著，沒辦法更新。請關掉簡報，再執行一次「分享給同學.bat」。"
    return f"「{name}」已更新：封面和最後一頁換成新網址與 QR 碼（{len(qr_media)} 個）。"


def show_page(url, png):
    b64 = base64.b64encode(png).decode()
    page = f"""<!doctype html><meta charset="utf-8"><title>金庫大逃脫 · 掃碼試玩</title>
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#0d131f;color:#f3f5f8;font-family:"Microsoft JhengHei",sans-serif;text-align:center}}
img{{width:min(62vh,80vw);background:#fff;border:6px solid #f0a83a;border-radius:16px}}h1{{margin:0 0 18px;font-size:44px;letter-spacing:6px}}p{{font-size:24px;margin:18px 0 0}}a{{color:#f0a83a}}</style>
<div><h1>金庫大逃脫 · 掃碼試玩</h1><img src="data:image/png;base64,{b64}" alt="QR code"><p><a href="{url}">{url}</a></p></div>"""
    path = os.path.join(tempfile.gettempdir(), "金庫大逃脫_掃碼試玩.html")
    open(path, "w", encoding="utf-8").write(page)
    os.startfile(path)


def main():
    if len(sys.argv) > 2 and sys.argv[1] == "--url":      # a fixed link made some other way
        url = sys.argv[2].rstrip("/")
        print("\n  給同學的網址：" + url + "\n")
        png = qr_png(url)
        print("  " + update_slides(url, png))
        show_page(url, png)
        return
    url = wait_for_link(sys.argv[1])
    if not url:
        print("  90 秒內沒有拿到網址。請看另一個視窗的訊息，關掉後再執行一次。")
        return
    print("\n  給同學的網址：" + url + "\n")
    png = qr_png(url)
    print("  " + update_slides(url, png))
    show_page(url, png)
    print("  已打開大張 QR 碼的頁面。\n  正在確認 Cloudflare 把網址建好（最多 2 分鐘）…")
    for _ in range(24):
        if link_ready(url):
            print("  連結可以用了，同學可以掃碼。")
            return
        time.sleep(5)
    print("  Cloudflare 還沒把這個網址建好（打開會看到 Error 1016）。"
          "\n  可以再等幾分鐘，或關掉兩個視窗、重新執行「分享給同學.bat」換一個網址。")


if __name__ == "__main__":
    main()
