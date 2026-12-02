"""Static source-state exports for the Lecture 21 click animations.

Pages 2 to 17 are rendered from the original shapes and timing, exactly as for
Lectures 18 and 19 (see render_lecture18_stages.py). Nothing new is drawn.
"""
import json
import render_lecture18_stages as base
ROOT=base.ROOT
if __name__=='__main__':
 records=[]
 for n in range(2,18):records+=base.stages('lecture21',n)
 (ROOT/'authoring/extracted/lecture21-animation-stages.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
 print('stages',len(records))
