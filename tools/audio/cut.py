from gen import *
nz=lambda w:w*min(.13/np.sqrt(np.mean(w[abs(w)>.01]**2)),.95/abs(w).max())
def last(w):  # part after the longest silence
    e=np.convolve(np.abs(w),np.ones(220)/220,'same');q=e<.008;q[-1]=False;i0=np.argmax(~q);best=(0,0);s=None
    end=len(w)-np.argmax(~q[::-1][1:])-1
    for i in range(i0,end):
        if q[i]:
            if s is None:s=i
        elif s is not None:
            if i-s>best[0]:best=(i-s,i)
            s=None
    return trim(w[max(0,best[1]-700):]) if best[0]>1800 else None
def frag(v,t,car,ls,ns,nw):
    w=syn(v,car+' '+say(t)+'.',ls=ls,ns=ns,nw=nw);w=last(w);return None if w is None else nz(w)
