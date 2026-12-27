import sherpa_onnx as s,glob,time,numpy as np
from piper import PiperVoice, SynthesisConfig
def tts():
    return PiperVoice.load(glob.glob('tts/vits*/*.onnx')[0])
def syn(v,x,ls=1.12,ns=.5,nw=.6):
    cs=list(v.synthesize(x,SynthesisConfig(length_scale=ls,noise_scale=ns,noise_w_scale=nw,normalize_audio=False)))
    return np.concatenate([np.concatenate([c.audio_float_array,np.zeros(int(.12*22050),'float32')]) for c in cs]).astype('float32')
def asr(threads=2):
    d=glob.glob('asr/*')[0]
    return s.OfflineRecognizer.from_omnilingual_asr_ctc(model=d+'/model.int8.onnx',tokens=d+'/tokens.txt',num_threads=threads)
def rec(r,x,sr=22050):
    st=r.create_stream();st.accept_waveform(sr,x);r.decode_stream(st);return st.result.text
if __name__=='__main__':
    v=tts();r=asr(4)
    for x in ["Habari ya asubuhi, mama.","Nyanya ni bei gani?","Naomba unipunguzie kidogo.","Sukuma wiki ni shilingi ishirini.","Ng'ombe wangu anakula majani.","Ninaitwa Daniel, ninatoka Uholanzi.","Nataka kilo mbili za viazi, tafadhali.","Asante sana, tutaonana kesho.","Ndizi","Sokoni","Mia mbili na hamsini.","Unakaa wapi?","Dhania na kitunguu saumu.","Shika hapa.","Samahani, sijaelewa. Unaweza kurudia polepole?"]:
        a=time.time();w=syn(v,x);b=time.time();y=rec(r,w);print(f"{x} => {y} | {len(w)/22050:.1f}s tts{b-a:.1f} asr{time.time()-b:.1f} pk{abs(w).max():.2f} {' '.join(''.join(p) for p in v.phonemize(x))}")
