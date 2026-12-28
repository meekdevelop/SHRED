"""Builds the Shred app. Edit the source files here, then run: python3 build.py <output folder>"""
import sys,os
here=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1];R=lambda f:open(os.path.join(here,f),encoding="utf-8").read()
head,app=R("head.html"),R("app.js").replace("/*@@MODULES@@*/",R("gear.js")+R("body.js")+R("me.js")+R("tour.js"))
js=R("data.js")+R("data2.js")+R("figs.js")+R("char.js")+app
i=head.index("<style>\n")+len("<style>\n");open(os.path.join(out,"index.html"),"w",encoding="utf-8").write(R("solo-head.html")+head[i:]+js)
if len(sys.argv)>2:open(sys.argv[2],"w",encoding="utf-8").write(head+js)
