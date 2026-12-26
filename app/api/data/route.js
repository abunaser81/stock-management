import { MongoClient } from 'mongodb';
import { NextResponse } from 'next/server';
import crypto from 'crypto';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const COLS=['products','categories','suppliers','orders','movements','customers'];
let clientPromise;
function db(){ if(!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set'); if(!clientPromise){const c=new MongoClient(process.env.MONGODB_URI);clientPromise=c.connect();} return clientPromise.then(c=>c.db(process.env.MONGODB_DB||'naser_stock')); }
const adminEmail=()=>(process.env.ADMIN_EMAIL||'admin@naser.com').toLowerCase();
const adminPass=()=>process.env.ADMIN_PASSWORD||'admin123';
const token=()=>crypto.createHash('sha256').update(adminEmail()+':'+adminPass()+':'+(process.env.AUTH_SECRET||'naser-stock-secret')).digest('hex');
const authed=req=>(req.headers.get('cookie')||'').includes('naser_stock_auth='+token());
const clean=x=>{const y={...x};delete y._id;return y;};
const IMG={mouse:'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',cable:'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80',shirt:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'};
async function seed(d){ if(await d.collection('categories').countDocuments()) return; const now=new Date().toISOString();
 await d.collection('categories').insertMany([{id:'cat-electronics',name:'Electronics',description:'Devices and accessories',createdAt:now},{id:'cat-grocery',name:'Grocery',description:'Daily essentials',createdAt:now},{id:'cat-clothing',name:'Clothing',description:'Fashion items',createdAt:now}]);
 await d.collection('suppliers').insertMany([{id:'sup-1',name:'Dhaka Wholesale Ltd',contact:'+880 1700-000000',email:'sales@dhakawholesale.example',address:'Dhaka, Bangladesh',createdAt:now}]);
 await d.collection('customers').insertMany([{id:'cus-1',name:'Walk-in customer',phone:'',email:'',address:'',createdAt:now}]);
 await d.collection('products').insertMany([
  {id:'prod-1',name:'Wireless Mouse',sku:'WM-001',category:'Electronics',supplier:'Dhaka Wholesale Ltd',quantity:45,lowStock:10,cost:450,price:750,unit:'pcs',image:IMG.mouse,description:'2.4GHz wireless optical mouse',brand:'Generic',location:'Shelf A1',featured:true,createdAt:now},
  {id:'prod-2',name:'USB Cable',sku:'USB-002',category:'Electronics',supplier:'Dhaka Wholesale Ltd',quantity:8,lowStock:15,cost:120,price:250,unit:'pcs',image:IMG.cable,description:'Fast-charging USB cable',brand:'Generic',location:'Shelf A2',featured:true,createdAt:now},
  {id:'prod-3',name:'Cotton T-Shirt',sku:'TS-003',category:'Clothing',supplier:'Dhaka Wholesale Ltd',quantity:60,lowStock:10,cost:300,price:550,unit:'pcs',image:IMG.shirt,description:'100% cotton t-shirt',brand:'Naser Fashion',location:'Rack B1',featured:true,createdAt:now}]); }
async function all(d){ await seed(d); const out={}; for(const c of COLS) out[c]=(await d.collection(c).find({}).sort({createdAt:-1}).limit(1000).toArray()).map(clean); return out; }
export async function GET(req){ const url=new URL(req.url);
 if(url.searchParams.get('public')){ try{ const d=await db(); await seed(d); const products=(await d.collection('products').find({}).sort({createdAt:-1}).limit(100).toArray()).map(p=>({id:p.id,name:p.name,sku:p.sku,category:p.category,quantity:p.quantity,price:p.price,unit:p.unit,image:p.image||'',description:p.description||'',brand:p.brand||'',featured:!!p.featured})); const categories=(await d.collection('categories').find({}).toArray()).map(clean); return NextResponse.json({products,categories}); }catch(e){ return NextResponse.json({error:e.message,products:[],categories:[]},{status:500}); } }
 if(!authed(req)) return NextResponse.json({error:'Unauthorised'},{status:401});
 try{ return NextResponse.json(await all(await db())); }catch(e){ return NextResponse.json({error:e.message},{status:500}); } }
export async function POST(req){ const body=await req.json().catch(()=>({}));
 if(body.action==='login'){ if(String(body.email||'').toLowerCase()===adminEmail()&&body.password===adminPass()){ const r=NextResponse.json({ok:true}); r.headers.set('Set-Cookie','naser_stock_auth='+token()+'; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax'+(process.env.NODE_ENV==='production'?'; Secure':'')); return r; } return NextResponse.json({error:'Invalid email or password'},{status:401}); }
 if(body.action==='logout'){ const r=NextResponse.json({ok:true}); r.headers.set('Set-Cookie','naser_stock_auth=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax'); return r; }
 if(!authed(req)) return NextResponse.json({error:'Unauthorised'},{status:401});
 try{ const d=await db(); await seed(d); const now=new Date().toISOString();
  if(body.action==='save'&&COLS.includes(body.collection)){ const item={...body.item}; if(item.image&&String(item.image).length>1200000) throw new Error('Image is too large. Please upload an image under about 900 KB or use an image URL.'); item.id=item.id||crypto.randomUUID(); item.updatedAt=now; item.createdAt=item.createdAt||now; await d.collection(body.collection).updateOne({id:item.id},{$set:item},{upsert:true}); }
  else if(body.action==='delete'&&COLS.includes(body.collection)){ await d.collection(body.collection).deleteOne({id:body.id}); }
  else if(body.action==='adjust'){ const p=await d.collection('products').findOne({id:body.productId}); if(!p) throw new Error('Product not found'); const qty=Math.abs(Number(body.quantity)||0); const delta=body.type==='in'?qty:-qty; const next=Math.max(0,(Number(p.quantity)||0)+delta); await d.collection('products').updateOne({id:p.id},{$set:{quantity:next,updatedAt:now}}); await d.collection('movements').insertOne({id:crypto.randomUUID(),productId:p.id,productName:p.name,type:body.type,quantity:qty,note:body.note||'',createdAt:now}); }
  else if(body.action==='sale'){ const p=await d.collection('products').findOne({id:body.productId}); if(!p) throw new Error('Product not found'); const qty=Math.max(1,Number(body.quantity)||1); if((Number(p.quantity)||0)<qty) throw new Error('Not enough stock for this sale'); const total=qty*(Number(body.price)||Number(p.price)||0); await d.collection('products').updateOne({id:p.id},{$set:{quantity:Number(p.quantity)-qty,updatedAt:now}}); await d.collection('orders').insertOne({id:crypto.randomUUID(),customer:body.customer||'Walk-in customer',productId:p.id,productName:p.name,quantity:qty,price:Number(body.price)||Number(p.price)||0,total,status:body.status||'Completed',createdAt:now}); await d.collection('movements').insertOne({id:crypto.randomUUID(),productId:p.id,productName:p.name,type:'out',quantity:qty,note:'Sale / order',createdAt:now}); }
  else return NextResponse.json({error:'Unknown action'},{status:400});
  return NextResponse.json(await all(d));
 }catch(e){ return NextResponse.json({error:e.message},{status:500}); } }
