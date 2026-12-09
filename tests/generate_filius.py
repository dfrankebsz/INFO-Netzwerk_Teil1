"""Generate original FILIUS topology fixtures. JavaBean XML in projekt/konfiguration.xml."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from xml.etree.ElementTree import Element,SubElement,tostring,indent
ROOT=Path(__file__).resolve().parents[1]/'public'/'filius'
def elt(p,tag,txt=None,**attrs):
    n=SubElement(p,tag,{k:str(v) for k,v in attrs.items()}); n.text=None if txt is None else str(txt); return n
def prop(p,key,tag,val): return elt(elt(p,'void',property=key),tag,val)
def obj(p,cls,**attrs): return elt(p,'object',**{'class':cls,**attrs})
def listobj(p):return obj(p,'java.util.LinkedList')
def make(name,hosts,links):
    root=Element('java',{'version':'17.0.1','class':'java.beans.XMLDecoder'})
    elt(root,'string','Filius version: 2.14.0')
    nodes=listobj(root)
    allnodes=[('Switch',260,90,None)]+hosts
    for i,(name_,x,y,ip) in enumerate(allnodes):
        n=obj(elt(nodes,'void',method='add'),'filius.gui.netzwerksicht.GUIKnotenItem',id=f'N{i}')
        label=obj(elt(n,'void',property='imageLabel'),'filius.gui.netzwerksicht.JSidebarButton')
        r=obj(elt(label,'void',property='bounds'),'java.awt.Rectangle')
        for v in (x,y,0,0):elt(r,'int',v)
        dev=obj(elt(n,'void',property='knoten'),'filius.hardware.knoten.'+('Switch' if i==0 else 'Rechner'))
        prop(dev,'name','string',name_)
        if i==0:
            ports=elt(dev,'void',property='anschluesse')
            for j in range(len(hosts)):elt(ports,'void',index=j,id=f'S{j}')
        else:
            prop(dev,'useIPAsName','boolean','false');prop(dev,'useMACAsName','boolean','false')
            ni=elt(elt(dev,'void',property='netzwerkInterfaces'),'void',index=0)
            prop(ni,'ip','string',ip);prop(ni,'subnetzMaske','string','255.255.255.0')
            elt(ni,'void',property='port',id=f'P{i}')
    cables=listobj(root)
    for i in links:
        item=obj(elt(cables,'void',method='add'),'filius.gui.netzwerksicht.GUIKabelItem')
        cable=obj(elt(item,'void',property='dasKabel'),'filius.hardware.Kabel')
        arr=elt(elt(cable,'void',property='anschluesse'),'array',**{'class':'filius.hardware.Port','length':2})
        for k,ref in enumerate((f'S{i-1}',f'P{i}')):elt(elt(arr,'void',index=k),'object',idref=ref)
        panel=elt(item,'void',property='kabelpanel')
        for k,ref in enumerate(('N0',f'N{i}'),1):elt(elt(panel,'void',property=f'ziel{k}'),'object',idref=ref)
    listobj(root);indent(root)
    with ZipFile(ROOT/name,'w',ZIP_DEFLATED) as z:z.writestr('projekt/konfiguration.xml',tostring(root,encoding='utf-8',xml_declaration=True))
hosts=[('Schnitt-1',90,250,'192.168.10.11'),('Schnitt-2',260,250,'192.168.10.12'),('Archiv',430,250,'192.168.10.20')]
make('A-vorlage.fls',hosts,[]);make('A-loesung.fls',hosts,[1,2,3]);make('B-vorlage.fls',hosts,[3]);make('B-loesung.fls',hosts,[1,2,3]);h=[hosts[0],hosts[2]];make('C-vorlage.fls',h,[1]);make('C-loesung.fls',h,[1,2]);
