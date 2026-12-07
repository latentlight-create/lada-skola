# hlasitost 0.85, fade-in 10 ms, fade-out 60 ms, 0.4 s ticha na konci
import wave,array,sys
src,dst=sys.argv[1:3]
w=wave.open(src); sr=w.getframerate(); a=array.array('h',w.readframes(w.getnframes())); w.close()
fi,fo=int(sr*.01),int(sr*.06); n=len(a)
out=array.array('h',(int(x*.85) for x in a))
for i in range(min(fi,n)): out[i]=int(out[i]*i/fi)
for i in range(min(fo,n)): out[n-1-i]=int(out[n-1-i]*i/fo)
out.extend([0]*int(sr*.4))
o=wave.open(dst,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(out.tobytes()); o.close()
