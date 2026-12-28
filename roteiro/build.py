import html,re
F='/home/claude/posto/node_modules/@fontsource/'
def ff(n,f,w=400): return "@font-face{font-family:'%s';src:url('file://%s') format('woff2');font-weight:%d}"%(n,F+f,w)
CSS=ff('Alfa','alfa-slab-one/files/alfa-slab-one-latin-400-normal.woff2')+ff('Osw','oswald/files/oswald-latin-500-normal.woff2',500)+ff('Elite','special-elite/files/special-elite-latin-400-normal.woff2')+ff('Goc','gochi-hand/files/gochi-hand-latin-400-normal.woff2')+ff('Rock','rock-salt/files/rock-salt-latin-400-normal.woff2')+'''
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box}html,body{margin:0}
body{font:400 10.8pt/1.46 'Source Sans 3',sans-serif;color:#1f1b18;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.p{position:relative;width:210mm;height:297mm;padding:19mm 19mm 20mm;background:#f6f3ec;overflow:hidden;break-after:page}
.p:last-child{break-after:auto}
.in{height:100%}
.n{position:absolute;left:19mm;right:19mm;bottom:9.5mm;display:flex;justify-content:space-between;font-size:8.6pt;color:#6d6459}
.n a{color:inherit;text-decoration:none}
h1{font:500 25pt/1.12 Osw,sans-serif;margin:0 0 3mm;letter-spacing:-.005em;text-wrap:balance}
h2{font:500 14pt/1.2 Osw,sans-serif;margin:6.5mm 0 1.8mm;color:#a3201a;text-wrap:balance}
h3{font:600 10.8pt/1.35 'Source Sans 3';margin:3.4mm 0 .6mm}
p{margin:0 0 2.4mm;text-wrap:pretty}.l{font-size:12.4pt;line-height:1.42;color:#3b342e;margin-bottom:4mm}
ul{margin:0 0 2.6mm;padding-left:4.6mm}li{margin:0 0 1.1mm;text-wrap:pretty}li::marker{color:#a3201a}
b{font-weight:650}
table{border-collapse:collapse;width:100%;margin:1.5mm 0 3mm;font-size:10pt;line-height:1.36}
th{font:500 9.6pt/1.25 Osw;text-align:left;color:#fff;background:#2a2420;padding:1.6mm 2.2mm;vertical-align:bottom}
td{padding:1.7mm 2.2mm;border-bottom:.25mm solid #d3cabb;vertical-align:top;text-wrap:pretty}td:first-child{font-weight:600}
.r{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.c{text-align:center}.nw{white-space:nowrap}
.t{display:inline-block;font:600 7.9pt/1 'Source Sans 3';padding:.9mm 1.7mm;border-radius:.8mm;white-space:nowrap;vertical-align:.35mm;margin-left:1mm}
.s{background:#a3201a;color:#fff}.j{background:#2f5a4b;color:#fff}.o{background:#e3d4ae;color:#4a3809}
h1 .t,h2 .t{vertical-align:middle;margin-left:2mm}
img{display:block;width:100%;object-fit:cover}
.two{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.two>div>h3:first-child{margin-top:0}
.box{background:#e9e2d3;padding:3.4mm 4.2mm;margin:3mm 0}.box p:last-child,.box ul:last-child{margin-bottom:0}.box h3{margin-top:0}
.dk{background:#12100f;color:#ece5d8}.dk h1{color:#fff}.dk h2{color:#ff7a5c}.dk .n{color:#a59a8b}.dk .l{color:#d8cfc0}.dk td{border-color:#3b332d}.dk .box{background:#231e1b}
.cap{font-size:8.8pt;color:#6d6459;margin:1.4mm 0 3.5mm}
.toc a{display:flex;justify-content:space-between;color:inherit;text-decoration:none;padding:1.45mm 0;border-bottom:.25mm solid #d3cabb}.toc a span:last-child{font-variant-numeric:tabular-nums;color:#a3201a;font-weight:600}
.ck td:first-child{width:7mm;padding-right:0}.ck td:first-child:before{content:'';display:block;width:3.4mm;height:3.4mm;border:.35mm solid #4a423a;margin-top:.5mm}.ck td:nth-child(2){font-weight:600;width:43mm}
.cks{list-style:none;padding:0}.cks li{padding-left:6.4mm;position:relative;margin-bottom:1.7mm}.cks li:before{content:'';position:absolute;left:0;top:.75mm;width:3.3mm;height:3.3mm;border:.35mm solid #4a423a}
.fol{font-family:Elite;font-size:10.4pt;line-height:1.35}
svg text{font-family:'Source Sans 3',sans-serif}
'''
P=[];TOC=[]
def page(body,toc=None,cls='',foot=True):
    P.append((body,toc,cls,foot))
    if toc: TOC.append((toc,len(P)))
S='<span class="t s">Sua ideia</span>';J='<span class="t j">Já no jogo</span>';O='<span class="t o">Proposta</span>'
def tb(head,rows,cls='',w=None):
    cg='<colgroup>'+''.join('<col style="width:%s">'%x for x in w)+'</colgroup>' if w else ''
    return '<table class="%s">%s%s<tbody>%s</tbody></table>'%(cls,cg,('<thead><tr>'+''.join('<th>%s</th>'%h for h in head)+'</tr></thead>') if head else '',''.join('<tr>'+''.join('<td>%s</td>'%c for c in r)+'</tr>' for r in rows))
def img(n,h,cap='',pos='50% 50%'): return '<img src="img/%s.jpg" style="height:%dmm;object-position:%s">'%(n,h,pos)+('<p class="cap">%s</p>'%cap if cap else '')
exec(open('texto.py').read())
out=[]
for i,(b,t,c,f) in enumerate(P):
    n=i+1
    if '@@TOC@@' in b: b=b.replace('@@TOC@@','<div class="toc">'+''.join('<a href="#p%d"><span>%s</span><span>%d</span></a>'%(k,x,k) for x,k in TOC)+'</div>')
    out.append('<section class="p %s" id="p%d"><div class="in">%s</div>%s</section>'%(c,n,b,'<div class="n"><span>Hollow Creek 24h, roteiro do jogo</span><a href="#p2">Sumário</a><span>%d</span></div>'%n if f else ''))
H=''.join(out)
H=re.sub(r'>([^<]+)<',lambda m:'>'+re.sub(r'"([^"]*)"',r'“\1”',m.group(1))+'<',H)
open('r.html','w').write('<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Hollow Creek 24h - Roteiro do jogo</title><style>'+CSS+'.num td:not(:first-child),.num th:not(:first-child){text-align:center;font-variant-numeric:tabular-nums}.n1{color:#a3201a}.mt{margin-top:4mm}</style></head><body>'+H+'</body></html>')
print(len(P))
