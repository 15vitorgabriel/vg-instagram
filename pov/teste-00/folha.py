import cv2,sys,numpy as np
n=sys.argv[2:];ims=[cv2.resize(cv2.imread(f'out/{k}.jpg'),(960,540),interpolation=cv2.INTER_AREA) for k in n]
while len(ims)%2:ims.append(np.zeros_like(ims[0]))
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(ims[i:i+2]) for i in range(0,len(ims),2)]))
