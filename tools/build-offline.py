# Makes one self-contained HTML file (all lessons and audio, no Claude conversations).
import base64, glob, json, os, re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
h = open("index.html").read()
h = h.replace('<link rel="stylesheet" href="css/site.css">', "<style>" + open("css/site.css").read() + "</style>")
emb = "<script>window.EMBED=" + json.dumps({os.path.basename(f)[:-4]: base64.b64encode(open(f, "rb").read()).decode() for f in sorted(glob.glob("audio/*.mp3"))}) + "</script>"
h = re.sub(r'<script src="([^"]+)"></script>', lambda m: "<script>" + open(m[1]).read().replace("</script", "<\\/script") + "</script>", h)
h = h.replace('<div id="toast"', emb + '\n<div id="toast"', 1)
open("sokoni-offline.html", "w").write(h); print(round(len(h) / 1e6, 1), "MB")
