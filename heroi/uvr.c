// rasteriza atributos no espaco uv
#include <math.h>
void uvr(const float*U,const float*A,int nf,int na,int W,int H,float*O,unsigned char*M){
 for(int f=0;f<nf;f++){const float*u=U+f*6;float x[3],y[3];for(int i=0;i<3;i++){x[i]=u[i*2]*W-.5f;y[i]=(1-u[i*2+1])*H-.5f;}
  float d=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0]);if(fabsf(d)<1e-9f)continue;
  int x0=floorf(fminf(x[0],fminf(x[1],x[2]))-1),x1=ceilf(fmaxf(x[0],fmaxf(x[1],x[2]))+1),y0=floorf(fminf(y[0],fminf(y[1],y[2]))-1),y1=ceilf(fmaxf(y[0],fmaxf(y[1],y[2]))+1);
  if(x0<0)x0=0;if(y0<0)y0=0;if(x1>W-1)x1=W-1;if(y1>H-1)y1=H-1;float e=.7f/sqrtf(fabsf(d));if(e>.5f)e=.5f;
  for(int j=y0;j<=y1;j++)for(int i=x0;i<=x1;i++){float a=((x[1]-i)*(y[2]-j)-(x[2]-i)*(y[1]-j))/d,b=((x[2]-i)*(y[0]-j)-(x[0]-i)*(y[2]-j))/d,c=1-a-b;int in=a>=0&&b>=0&&c>=0;if(a<-e||b<-e||c<-e)continue;long k=(long)j*W+i;if(M[k]==2||(M[k]==1&&!in))continue;M[k]=in?2:1;for(int q=0;q<na;q++)O[k*na+q]=a*A[(f*3+0)*na+q]+b*A[(f*3+1)*na+q]+c*A[(f*3+2)*na+q];}}}
