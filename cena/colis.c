// mapa de colisao: 0 livre, 1 obstaculo baixo, 2 obstaculo alto. pontos sobre cada triangulo entre a canela e a cabeca
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
static const float X0=-31.5f,Y0=-33.5f,C=.025f;enum{NX=2520,NY=2680};static float H[NY][NX];
static const float IS[6][2]={{-8,-11.4},{0,-11.4},{8,-11.4},{-8,-17.3},{0,-17.3},{8,-17.3}};
static float chao(float x,float y){if(fabsf(x)<14.6f&&y>-2.3f&&y<24.6f)return .15f;for(int i=0;i<6;i++)if(fabsf(x-IS[i][0])<2.2f&&fabsf(y-IS[i][1])<.55f)return .15f;return 0;}
int main(int a,char**v){FILE*f=fopen(v[1],"rb");float t[9];while(fread(t,4,9,f)==9){float l=0;for(int e=0;e<3;e++){float d=0;for(int k=0;k<3;k++){float q=t[e*3+k]-t[(e+1)%3*3+k];d+=q*q;}if(d>l)l=d;}
 float z0=fminf(t[2],fminf(t[5],t[8])),z1=fmaxf(t[2],fmaxf(t[5],t[8]));if(z1<.14f||z0>2.05f)continue;int n=(int)(sqrtf(l)/.011f)+1;if(n>6000)n=6000;
 for(int i=0;i<=n;i++)for(int j=0;j<=n-i;j++){float u=(float)i/n,w=(float)j/n,s=1-u-w;float x=t[0]*s+t[3]*u+t[6]*w,y=t[1]*s+t[4]*u+t[7]*w,z=t[2]*s+t[5]*u+t[8]*w;int c=(int)floorf((x-X0)/C),r=(int)floorf((y-Y0)/C);if(c<0||r<0||c>=NX||r>=NY)continue;float h=z-chao(x,y);if(h>.155f&&h<1.82f&&h>H[r][c])H[r][c]=h;}}
 fclose(f);f=fopen(v[2],"wb");for(int r=0;r<NY;r++)for(int c=0;c<NX;c++){unsigned char b=H[r][c]<=0?0:H[r][c]<.66f?1:2;fwrite(&b,1,1,f);}fclose(f);return 0;}
