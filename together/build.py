# generates the static walkthrough pages (run once; output committed)
SEED='<svg class="seed" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" aria-hidden="true"><path d="M8 40 C 18 33, 36 33, 46 40"/><ellipse cx="27" cy="29" rx="4.2" ry="6" transform="rotate(16 27 29)"/></svg>'
PATHS={
 'wish':[('wish.html','Wish'),('thanks.html','Thanks'),('wishing.html','Wishing'),('aivi.html','Aivi'),('plot.html','Plot'),('finished.html','Finished')],
 'home':[('home.html','Gallery'),('home-offer.html','Offer'),('home-thanks.html','Thanks'),('home-aivi.html','Aivi')],
}
def page(fn,path,title,whose,body,back,nxt,nxt_label='Next',path_note=''):
    nav=''
    if path:
        nav='<ul class="path" aria-label="Steps">'+''.join(f'<li><a href="{h}"{" aria-current=page" if h==fn else ""}>{l}</a></li>' for h,l in PATHS[path])+'</ul>'
        if path_note:
            nav += '<p class="path-note">'+path_note+'</p>'
    pager='<div class="pager">'+(f'<a class="tl soft" href="{back}">Back</a>' if back else '<span class="end"></span>')+(f'<a class="tl go" href="{nxt}">{nxt_label}</a>' if nxt else '<span class="end"></span>')+'</div>'
    w=f'<p class="whose">{whose}</p>' if whose else ''
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#f6f3ed">
<title>{title} · Aivi</title>
<link rel="icon" href="data:,">
<link rel="preload" href="../fonts/cormorant.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="together.css">
</head>
<body>
<header class="top">
  <a class="name" href="index.html">Aivi</a>
  <a class="tl soft" href="index.html" style="font-size:12px;border:0">Together</a>
</header>
<main class="wrap" id="main">
{nav}
{w}
{body}
{pager}
</main>
<script src="together.js"></script>
</body>
</html>
'''
def chips(items,on=(),ro=False):
    return '<div class="chips">'+''.join(f'<button type="button" class="chip{" ro" if ro else ""}" aria-pressed="{"true" if i in on else "false"}">{i}</button>' for i in items)+'</div>'
P={}

P['index.html']=page('index.html',None,'Together','', f'''
<h1 style="margin-top:34px">Together</h1>
<p class="lead">Two quiet ways to work with Aivi, so she never has to carry it all herself.</p>
<a class="start-card" href="wish.html"><h2>Make a wish</h2><p>Someone asks for something. Aivi answers with one tap. If she plants it, they watch it grow.</p><span class="tl">Start, six screens</span></a>
<a class="start-card" href="home.html"><h2>Bring a piece home</h2><p>Someone makes a gentle offer on a painting. Aivi answers with one tap.</p><span class="tl">Start, four screens</span></a>
<p class="small soft" style="margin-top:28px">A walkthrough with made-up people and amounts. Nothing here sends or saves anything.</p>
''',None,None)

P['wish.html']=page('wish.html','wish','Make a wish','What Mara sees', f'''
<h1>Make a wish</h1>
<p class="lead">Tell Aivi about something you'd love to see painted. Answer what you like.</p>
<div class="q"><label for="story">What's the story behind it?</label>
<textarea id="story" rows="4">My grandfather built a small cabin on a lake in Michigan. I want to remember the dusk light from its dock.</textarea></div>
<div class="q"><span class="ql">Anything that inspires it?</span>
<div class="drop" id="drop"><button type="button" class="slot" aria-label="Add a photo">+</button><button type="button" class="slot" aria-label="Add a photo">+</button><button type="button" class="slot" aria-label="Add a photo">+</button></div>
<p class="hint">A few photos help. Tap to add.</p></div>
<div class="q" id="tag-q"><span class="ql">Tags</span>
<p class="hint" style="margin:0 0 12px">Tap a few that feel right, or add your own.</p>
<div class="tag-cloud" id="tag-cloud" role="group" aria-label="Popular tags"></div>
<div class="chosen" id="chosen" hidden></div>
<div class="add-own"><label class="hide" for="tag-in">Add your own</label><input type="text" id="tag-in" placeholder="add your own" autocomplete="off" maxlength="40"><button type="button" class="tl" id="tag-add">Add</button></div></div>
<div class="q" id="place-q"><span class="ql">Where might it live?</span>
<p class="hint" style="margin:0 0 12px">Tap a few, or add your own.</p>
<div class="tag-cloud" id="place-cloud" role="group" aria-label="Popular places"></div>
<div class="chosen" id="place-chosen" hidden></div>
<div class="add-own"><label class="hide" for="place-in">Add your own place</label><input type="text" id="place-in" placeholder="add your own" autocomplete="off" maxlength="40"><button type="button" class="tl" id="place-add">Add</button></div></div>
<div class="q"><span class="ql">If you'd like a reply</span>
<div class="two"><input type="text" aria-label="First name" placeholder="First name (optional)" value="Mara"><input type="text" aria-label="Email" placeholder="Email (optional)" value="mara@example.com"></div>
<p class="hint">Private. Only Aivi sees it.</p></div>
<p class="closing">This is a possibility, not an order. Aivi paints what moves her.</p>
<a class="btn" href="thanks.html">Leave my wish</a>
''','index.html','thanks.html')

P['thanks.html']=page('thanks.html','wish','Thank you','What Mara sees', f'''
{SEED}
<h1>Thank you, Mara.</h1>
<div class="soft-lines" style="margin-top:22px">
<p>Your wish is with Aivi. She'll read it when she can.</p>
<p>If it moves her, she'll plant it, and you'll get a private page to watch it grow. There's no date.</p>
<p>Either way, you'll hear back kindly.</p>
</div>
''','wish.html','wishing.html','What people are wishing for')

P['wishing.html']=page('wishing.html','wish','What people are wishing for','What anyone can see', f'''
<h1>What people are wishing for</h1>
<p class="lead">The words people reach for, grown by how often they're used.</p>
<div class="tag-cloud public" id="wish-cloud" aria-label="Mood and subject tags, sized by how often they're used"></div>
<h2 class="cloud-sub">Where they might live</h2>
<div class="tag-cloud public small" id="place-wish-cloud" aria-label="Place tags, sized by how often they're used"></div>
''','thanks.html','aivi.html',"Now Aivi's side",
path_note="Walkthrough only: new tags appear here after a few uses, or Aivi's OK.")

P['aivi.html']=page('aivi.html','wish','A new wish','What Aivi sees', f'''
<div class="card">
<span class="cap">A new wish</span>
<h3>A lake cabin at dusk</h3><p class="by">from Mara</p>
<div class="brow"><span class="cap">The story</span><p>My grandfather built a small cabin on a lake in Michigan. I want to remember the dusk light from its dock.</p></div>
<div class="brow"><span class="cap">Inspiration</span><div class="tiles"><span class="tile"><i>dock</i></span><span class="tile b"><i>cabin</i></span><span class="tile c"><i>lake</i></span></div></div>
<div class="brow"><span class="cap">Tags</span><div class="tag-cloud ro" aria-label="Mara's tags"><span class="tag on">#lakeside</span><span class="tag on">#moonlight</span><span class="tag on">#nostalgic</span></div></div>
<div class="brow"><span class="cap">Where it might live</span><div class="tag-cloud ro place" aria-label="Mara's place tags"><span class="tag on">#reading-nook</span></div></div>
</div>
<div class="answers" id="answers" role="group" aria-label="Your answer">
<button type="button" class="ans" data-a="plant" aria-pressed="true">Plant it<small>I'm drawn to this. No date promised.</small></button>
<button type="button" class="ans" data-a="more" aria-pressed="false">Tell me more<small>Pick one quick question.</small></button>
<button type="button" class="ans" data-a="no" aria-pressed="false">Not this one<small>Send a kind thank-you.</small></button>
</div>
<div id="qpick" class="hide"><span class="cap">Which question?</span><div class="qlist" id="qlist">
<button type="button" class="chip" aria-pressed="true">What time of day do you remember most?</button>
<button type="button" class="chip" aria-pressed="false">What's the one detail I shouldn't leave out?</button>
<button type="button" class="chip" aria-pressed="false">Is there a color that feels like it?</button>
<button type="button" class="chip" aria-pressed="false">Who will it hang for?</button></div></div>
<span class="cap">Mara will receive</span>
<div class="note" id="note"></div>
<button type="button" class="btn" id="send">Send this note</button>
<p class="sent" id="sent" role="status" aria-live="polite"></p>
''','wishing.html','plot.html','Next: the shared plot')

STAGE='''<div class="stage" aria-label="Growth stage">
<div class="{a}"><svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><path d="M5 28 C 12 23, 26 23, 33 28"/><ellipse cx="19" cy="20" rx="3.4" ry="4.8" transform="rotate(16 19 20)"/></svg><b>Seed</b></div>
<div class="{b}"><svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 32 L19 17"/><path d="M19 20 C 11 19, 8 13, 9 8 C 16 8, 20 13, 19 20 Z"/><path d="M20 23 C 27 22, 30 17, 30 12 C 24 12, 20 17, 20 23 Z"/></svg><b>Sprouting</b></div>
<div class="{c}"><svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 34 L19 21"/><path d="M19 17 C 19 8, 25 5, 27 7 C 29 10, 25 16, 19 17 Z"/><path d="M19 17 C 19 8, 13 5, 11 7 C 9 10, 13 16, 19 17 Z"/><path d="M19 19 C 22 19, 26 21, 27 24 C 24 26, 20 24, 19 19 Z"/></svg><b>Blooming</b></div>
</div>'''
P['plot.html']=page('plot.html','wish','Shared plot','What you both see', f'''
<span class="cap">A private page for Mara and Aivi</span>
<h1>A lake cabin at dusk</h1>
{STAGE.format(a='on',b='on',c='')}
<p class="small soft" style="margin:6px 0 0"><em>Sprouting.</em> No dates here, only growth.</p>
<div class="view-toggle" id="vt"><button type="button" class="tl" data-v="mara">Mara's view</button><button type="button" class="tl soft" data-v="aivi">Aivi's view</button></div>
<div class="composer" id="c-mara"><span class="cap">Add something that inspires it</span><button type="button" class="btn line" id="add-insp">Add a photo</button></div>
<div class="composer hide" id="c-aivi"><span class="cap">Share a little progress</span><input type="text" id="aivi-line" placeholder="A line, if you like" aria-label="Optional line"><button type="button" class="btn line" id="add-prog">Drop a photo</button></div>
<ol class="tline" id="tline">
<li class="new"><span class="who">Mara</span><span class="tile b" style="aspect-ratio:16/9"><i>the dock, last July</i></span><p class="line">The light on the dock, last July.</p></li>
<li><span class="who">Aivi</span><div class="ph-img"><img src="img/cabin-roof.jpg" alt="Early stage of the cabin at dusk: the sky and the cabin roof are painted." width="1076" height="820" loading="lazy"></div><p class="line">The roof is in. Waiting for the sky to dry.</p>
<div class="react" role="group" aria-label="Reactions"><button type="button" class="chip" aria-pressed="true">Love this</button><button type="button" class="chip" aria-pressed="false">Take your time</button><button type="button" class="chip" aria-pressed="false">Quiet</button></div></li>
<li><span class="who">Aivi</span><div class="ph-img"><img src="img/cabin-wash.jpg" alt="The first wash of a dusk sky, blue into pink, with a thin moon." width="1076" height="330" loading="lazy"></div></li>
<li><span class="who">Aivi</span><p class="line">Planted. No date promised.</p></li>
</ol>
''','aivi.html','finished.html','Next: when it is finished')

P['finished.html']=page('finished.html','wish','Finished','What Mara sees', f'''
<span class="cap">A lake cabin at dusk</span>
<h1>It bloomed.</h1>
{STAGE.format(a='on',b='on',c='on')}
<div class="sheet done-sheet" style="transform:rotate(-.5deg);margin-top:26px"><img src="img/cabin-done.jpg" alt="The finished watercolor of a white cabin behind wildflowers at dusk, with a thin moon." width="1076" height="1124"></div>
<p class="lead">Aivi finished it. You asked first, so you get the first chance to bring it home, at the price Aivi sets now.</p>
<div class="choice" id="choice">
<button type="button" class="ans" data-c="a" aria-pressed="false">Bring it home<small>Aivi will send you the price.</small></button>
<button type="button" class="ans" data-c="b" aria-pressed="false">Let it join her gallery<small>No pressure either way.</small></button></div>
<p class="sent" id="cmsg" role="status" aria-live="polite"></p>
''','plot.html',None)

# ---- Bring a piece home (offers) ----
G=[('books-hydrangea','Hydrangea on two books',1320,1394,'av','Offers so far: $40, $55'),
   ('owl','Barn owl',1076,1102,'av','Offers so far: $60, $85'),
   ('peter-4-10','1 Peter 4:10',1314,1302,'',''),
   ('cottage','White cottage at dusk',1076,1124,'',''),
   ('frog','Frog under a flower',716,1276,'av','Offers so far: not yet'),
   ('road','Sunny days',716,772,'sold','')]
fig=''
for s,t,w,h,k,rec in G:
    ii=f'<div class="sheet {"sold-img" if k=="sold" else ""}"><img src="../img/{s}.jpg" width="{w}" height="{h}" loading="lazy" alt="{t}"></div>'
    if k=='av':
        meta=f'<span class="av">Available</span><span class="small soft" style="display:block;font-style:italic;margin-top:4px;font-size:15px">{rec}</span><a class="home" href="home-offer.html?p={s}">Make an offer</a>'
    elif k=='sold':
        meta='<span class="sold">Found a home</span>'
    else: meta=''
    fig+=f'<figure>{ii}<figcaption><p class="t">{t}</p>{meta}</figcaption></figure>'
P['home.html']=page('home.html','home','Bring a piece home','What a visitor sees', f'''
<h1>Bring a piece home</h1>
<p class="lead">If one of these is meant for your walls, make an offer. Past offers are shown as amounts only, so you know what it costs to bring her work home.</p>
<div class="gal">{fig}</div>
''','index.html','home-offer.html','Make an offer')

P['home-offer.html']=page('home-offer.html','home','Make an offer','What a visitor sees', f'''
<h1>Make an offer</h1>
<div class="pick"><div class="sheet"><img id="pk-img" src="../img/owl.jpg" alt="" width="1076" height="1102"></div><div><span class="cap">For</span><b id="pk-title">Barn owl</b></div></div>
<div class="q"><label for="amt">Your offer</label><div class="fieldline" style="margin:0"><span style="font-size:24px">$</span><input type="text" id="amt" inputmode="numeric" value="75" style="width:150px" aria-label="Offer amount in dollars"></div></div>
<div class="q"><span class="ql">So Aivi can write back</span>
<div class="two"><input type="text" aria-label="First name" placeholder="First name" value="Theo"><input type="text" aria-label="Email" placeholder="Email" value="theo@example.com"></div>
<p class="hint">Private. Only Aivi sees it.</p></div>
<div class="q"><label for="msg">A note for Aivi <span class="soft">(optional)</span></label>
<textarea id="msg" rows="3">The owl reminds me of my mother's kitchen window.</textarea></div>
<p class="small soft" style="font-style:italic">If an offer isn't taken, the amount, never your name, may be shown beside the piece.</p>
<a class="btn" href="home-thanks.html" style="margin-top:14px">Send my offer</a>
''','home.html','home-thanks.html')

P['home-thanks.html']=page('home-thanks.html','home','Thank you','What a visitor sees', f'''
{SEED}
<h1>Thank you, Theo.</h1>
<div class="soft-lines" style="margin-top:22px"><p>Aivi will write back to you personally.</p></div>
''','home-offer.html','home-aivi.html',"Now Aivi's side")

P['home-aivi.html']=page('home-aivi.html','home','An offer','What Aivi sees', f'''
<div class="card">
<span class="cap">A new offer</span>
<h3>Barn owl</h3><p class="by">from Theo</p>
<div class="pick" style="margin:0 0 12px"><div class="sheet"><img src="../img/owl.jpg" alt="" width="1076" height="1102"></div><div><span class="cap">Offer</span><b>$75</b></div></div>
<div class="brow"><span class="cap">His note</span><p>The owl reminds me of my mother's kitchen window.</p></div>
<div class="brow"><span class="cap">Offers so far</span><p id="rec">$60, $85</p></div>
</div>
<div class="answers" id="oans" role="group" aria-label="Your answer">
<button type="button" class="ans" data-a="acc" aria-pressed="true">Accept<small>Send a payment link.</small></button>
<button type="button" class="ans" data-a="no" aria-pressed="false">Not this time<small>Send a kind decline. The amount joins the record.</small></button>
<button type="button" class="ans" data-a="home" aria-pressed="false">Already found a home<small>Let them know kindly.</small></button>
</div>
<span class="cap">Theo will receive</span>
<div class="note" id="onote"></div>
<button type="button" class="btn" id="osend">Send this note</button>
<p class="sent" id="osent" role="status" aria-live="polite"></p>
''','home-thanks.html',None)
import io
for fn,h in P.items(): io.open(fn,'w',encoding='utf8').write(h)
print(list(P))
