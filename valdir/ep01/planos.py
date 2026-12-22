import json,sys
from playwright.sync_api import sync_playwright
from cap import abre
with sync_playwright() as pw:
    b,p=abre(pw,8130);i=p.evaluate('info');json.dump(i['planos'],open('planos.json','w'));json.dump(i['FR'],open('frases.json','w'));print(i['FIM'],[round(x,2) for x in i['planos']])
