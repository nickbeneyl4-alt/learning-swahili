import json,os,glob
J=json.load(open('jobs.json'));old={x[0] for x in json.load(open('short.all.json'))}
S=[[i,t] for i,t in J if i not in old and len(t.split())==1]
json.dump(S,open('short.json','w'));print(len(S),'short',[t for i,t in S][:200])
