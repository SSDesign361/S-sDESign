import { calcPrice } from '../../lib/pricing';
export default function handler(req,res){
  if(req.method!=='POST'){res.status(405).json({error:'Method not allowed'});return;}
  const {widthIn,heightIn}=req.body||{};
  if(!widthIn||!heightIn){res.status(400).json({error:'Missing widthIn or heightIn'});return;}
  const quote=calcPrice({widthIn:Number(widthIn),heightIn:Number(heightIn)});
  res.status(200).json(quote);
}
