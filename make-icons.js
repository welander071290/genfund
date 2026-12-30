// Tegner app-ikonet (prismærke på salviegrøn baggrund) og gemmer som PNG uden eksterne pakker.
const fs=require('fs'),zlib=require('zlib');
const crcT=new Int32Array(256).map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c});
const crc=b=>{let c=-1;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return (c^-1)>>>0};
const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
function shade(x,y){ // x,y i 0..1 – returnerer [r,g,b]
  const bg=[91,127,106],tag=[245,241,234],hole=[91,127,106],str=[196,109,74];
  // roter 45° omkring centrum
  const cx=x-.5,cy=y-.5,a=-Math.PI/4,u=cx*Math.cos(a)-cy*Math.sin(a),v=cx*Math.sin(a)+cy*Math.cos(a);
  // mærke: rektangel med afskårne hjørner i toppen, hul og snor
  const w=.16,inBody=Math.abs(u)<w&&v>-.16&&v<.3,inTip=v<=-.16&&v>-.3&&Math.abs(u)<.07+(w-.07)*(v+.3)/.14;
  const inHole=Math.hypot(u,v+.2)<.035;
  const sx=u+.1,sy=v+.2,onStr=Math.abs(Math.hypot(sx,sy)-.1)<.011&&(sy<0||sx<0)&&v<-.2;
  // tekstlinjer på mærket
  const line=Math.abs(u)<.09&&((v>.02&&v<.05)||(v>.11&&v<.14&&Math.abs(u)<.06));
  if(line)return [200,190,176];
  if(inHole)return hole;
  if(inBody||inTip)return tag;
  if(onStr)return str;
  return bg;
}
function png(size,file){
  const ss=4,raw=Buffer.alloc((size*3+1)*size);
  for(let y=0;y<size;y++){raw[y*(size*3+1)]=0;for(let x=0;x<size;x++){let r=0,g=0,b=0;
    for(let i=0;i<ss;i++)for(let j=0;j<ss;j++){const c=shade((x+(i+.5)/ss)/size,(y+(j+.5)/ss)/size);r+=c[0];g+=c[1];b+=c[2]}
    const o=y*(size*3+1)+1+x*3,n=ss*ss;raw[o]=r/n;raw[o+1]=g/n;raw[o+2]=b/n}}
  const ih=Buffer.alloc(13);ih.writeUInt32BE(size,0);ih.writeUInt32BE(size,4);ih[8]=8;ih[9]=2;
  fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
}
png(180,__dirname+'/icon-180.png');png(512,__dirname+'/icon-512.png');
