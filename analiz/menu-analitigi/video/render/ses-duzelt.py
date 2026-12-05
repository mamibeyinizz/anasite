#!/usr/bin/env python3
"""QR boşluğunu kısalt (0,49–0,89 sn → ~0,10 sn), başa 0,12 sn sessizlik ekle; cue.json üret."""
import numpy as np, subprocess, json, wave, os
SR=48000; HERE=os.path.dirname(os.path.abspath(__file__)); V=os.path.join(HERE,'..','ses')
raw=subprocess.check_output(['ffmpeg','-v','error','-i',V+'/anlatim-analitik.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'])
x=np.frombuffer(raw,dtype='<f4').astype(np.float64)
A_END=0.589; B_START=0.891; PAD=0.0; L=0.05
a=x[int(L*SR):int(A_END*SR)].copy(); b=x[int(B_START*SR):].copy()
print('join RMS a-tail/b-head (dB):',20*np.log10(np.sqrt(np.mean(a[-480:]**2))+1e-9),20*np.log10(np.sqrt(np.mean(b[:480:]**2))+1e-9))
f=int(0.005*SR); a[-f:]*=np.linspace(1,0,f); b[:f]*=np.linspace(0,1,f)
y=np.concatenate([np.zeros(int(PAD*SR)),a,b])
w=wave.open(V+'/anlatim-analitik-duzeltilmis.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes()); w.close()
def F(t): return max(0,t-L)+PAD if t<A_END else t-(B_START-A_END)-L+PAD
print('süre',len(y)/SR)
# silencedetect fraz sınırları (orijinal) + whisper kelime başlangıçları (orijinal)
P=[(0.0,3.203),(3.688,5.860),(6.192,8.574),(8.930,10.573),(10.922,12.853),(13.227,15.828),(16.186,20.503),(20.818,25.875),(26.184,29.972),(30.326,35.573),(35.858,41.424),(41.768,44.594),(44.955,49.562)]
W={1:[("QR",0.0),("menünüzü",0.89),("gerçekten",1.42),("kaç",2.0),("masa",2.3),("kullanıyor",2.56)],
2:[("Müşteri",3.69),("menüde",4.08),("bir",4.42),("şey",4.52),("arıyor",4.72),("bulamıyor",5.32)],
3:[("Çok",6.19),("özel",6.32),("bir",6.66),("ürün",6.9),("fark",7.12),("edilmeden",7.34),("geçiliyor",7.82)],
4:[("Bir",8.93),("masa",9.0),("menüyü",9.28),("hiç",9.7),("açmıyor",9.98)],
5:[("Siz",10.92),("bunların",11.06),("hiçbirini",11.38),("görmüyorsunuz",12.0)],
6:[("Menü",13.23),("Analitiği",13.46),("bunların",14.18),("hepsini",14.44),("görünür",14.98),("yapar",15.4)],
7:[("Menünün",16.19),("kaç",16.58),("kez",16.82),("kaç",17.4),("kişi",17.58),("tarafından",17.76),("hangi",18.44),("saatte",18.92),("açıldığını",19.32),("görürsünüz",19.78)],
8:[("En",20.82),("çok",20.94),("tıklanan",21.1),("ürünleri",21.66),("hiç",22.48),("tıklanmayanları",22.64),("ve",23.58),("detayı",24.0),("açılma",24.36),("oranını",24.8),("görürsünüz",25.16)],
9:[("Hangi",26.18),("masadan",26.48),("kaç",26.84),("hareket",27.14),("geldiğini",27.5),("hiç",28.48),("okutulmayan",28.64),("masaları",29.26),("da",29.76)],
10:[("Müşterinin",30.33),("menüde",30.84),("aradığı",31.24),("ama",31.6),("bulamadığı",31.94),("ürünleri",32.58),("ve",33.06),("hangi",33.48),("ihtiyaçla",33.84),("geldiğini",34.38),("görürsünüz",34.82)],
11:[("Sipariş",35.86),("alıyorsanız",36.38),("sepete",37.42),("konup",37.64),("gönderilmeyen",37.94),("ürünleri",38.68),("ve",39.18),("hangi",39.62),("aşamada",39.98),("kaybettiğinizi",40.4),("de",41.22)],
12:[("Tarihe",41.8),("ve",42.18),("masaya",42.34),("göre",42.7),("filtreleyin",42.92),("raporu",43.66),("indirin",44.16)],
13:[("Düzeltin",44.98),("yeniden",45.58),("ölçün",46.22),("Menü",47.04),("Analitiği",47.28),("Tahmin",48.24),("değil",48.58),("veri",49.34)]}
out={'pad':PAD,'dur_ses':len(y)/SR,'phrases':[]}
for i,(s,e) in enumerate(P,1):
    out['phrases'].append({'id':i,'s':round(F(s),3),'e':round(F(e),3),'words':[[w,round(F(t),3)] for w,t in W[i]]})
out['speech_end']=out['phrases'][-1]['e']; out['DUR']=round(out['speech_end']+0.8,2)
json.dump(out,open(V+'/cue.json','w'),ensure_ascii=False,indent=1); print(out['speech_end'],out['DUR'])
for p in out['phrases']: print(p['id'],p['s'],p['e'],round(p['e']-p['s'],2))
