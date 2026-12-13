import { deflateSync } from "node:zlib";
const u32 = n => { const b=Buffer.alloc(4); b.writeUInt32BE(n>>>0); return b; };
function chunk(type,data) {
 const name=Buffer.from(type), bytes=Buffer.concat([name,data]); let crc=0xffffffff;
 for(const v of bytes){crc^=v;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
 return Buffer.concat([u32(data.length),bytes,u32(crc^0xffffffff)]);
}
export function scorePng(score) {
 const size=288, center=size/2, radius=size*.42, half=size*.04;
 const color=score<40?[239,68,68]:score<70?[245,158,11]:[16,185,129];
 const raw=Buffer.alloc(size*(size*3+1));
 const end=score*Math.PI*2/100;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
 const dx=x+.5-center,dy=y+.5-center;
 const r=Math.hypot(dx,dy),angle=(Math.atan2(dx,-dy)+Math.PI*2)%(Math.PI*2);
 let rgb=[255,255,255];
 if(Math.abs(r-radius)<=half)rgb=[240,240,240];
 if(score>0&&((Math.abs(r-radius)<=half&&angle<=end)||Math.hypot(dx,dy+radius)<=half||Math.hypot(dx-radius*Math.sin(end),dy+radius*Math.cos(end))<=half))rgb=color;
 const k=y*(size*3+1)+1+x*3;raw[k]=rgb[0];raw[k+1]=rgb[1];raw[k+2]=rgb[2];
 }
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",Buffer.concat([u32(size),u32(size),Buffer.from([8,2,0,0,0])])),chunk("IDAT",deflateSync(raw)),chunk("IEND",Buffer.alloc(0))]);
}
export default function handler(req,res){
 if(req.method!=="GET")return res.status(405).end();
 const s=req.query.score;
 if(typeof s!=="string"||!/^(?:0|[1-9][0-9]?|100)$/.test(s))return res.status(400).end();
 res.setHeader("Content-Type","image/png");res.setHeader("Cache-Control","public, max-age=86400");
 return res.status(200).send(scorePng(Number(s)));
}
