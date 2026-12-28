#include <math.h>
#include <stdlib.h>
// gcc -O3 -march=native -ffast-math -shared -fPIC ras.c -o ras.so -lm
void ras(const float*P,const float*C,int nt,const float*M,int W,int H,float*Z,float*O){ // P nt*9 mundo, C nt*3 cor*luz, M 3x4 view (x dir,y cima,z frente) + foco em M[12]
 float f=M[12];
 #pragma omp parallel for
 for(int band=0;band<4;band++){int y0b=H*band/4,y1b=H*(band+1)/4;
 for(int t=0;t<nt;t++){float X[3],Y[3],D[3];int ok=1;for(int k=0;k<3;k++){const float*p=P+t*9+k*3;float v[3];for(int r=0;r<3;r++)v[r]=M[r*4]*p[0]+M[r*4+1]*p[1]+M[r*4+2]*p[2]+M[r*4+3];if(v[2]<.05f){ok=0;break;}D[k]=1.f/v[2];X[k]=W*.5f+f*v[0]*D[k];Y[k]=H*.5f-f*v[1]*D[k];}
  if(!ok)continue;float a=(X[1]-X[0])*(Y[2]-Y[0])-(X[2]-X[0])*(Y[1]-Y[0]);if(fabsf(a)<1e-9f)continue;
  int x0=fmaxf(0,floorf(fminf(X[0],fminf(X[1],X[2])))),x1=fminf(W-1,ceilf(fmaxf(X[0],fmaxf(X[1],X[2])))),y0=fmaxf(y0b,floorf(fminf(Y[0],fminf(Y[1],Y[2])))),y1=fminf(y1b-1,ceilf(fmaxf(Y[0],fmaxf(Y[1],Y[2]))));
  for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float px=x+.5f,py=y+.5f;float w0=((X[1]-px)*(Y[2]-py)-(X[2]-px)*(Y[1]-py))/a,w1=((X[2]-px)*(Y[0]-py)-(X[0]-px)*(Y[2]-py))/a,w2=1-w0-w1;if(w0<0||w1<0||w2<0)continue;float d=w0*D[0]+w1*D[1]+w2*D[2];int i=y*W+x;if(d>Z[i]){Z[i]=d;O[i*3]=C[t*3];O[i*3+1]=C[t*3+1];O[i*3+2]=C[t*3+2];}}
 }}}
