async function api(path,data,token){
 const headers={'Content-Type':'application/json',apikey:'sb_publishable_OO5DEln-57CoSG5dUk29fw_xDUsB79p'};
 if(token)headers.Authorization='Bearer '+token;
 const r=await fetch('https://drefpzewkiyckbilcktw.supabase.co/'+path,{method:'POST',headers,body:JSON.stringify(data),keepalive:true,referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('No se pudo completar la solicitud');
 return r.status===204?null:r.json();
}
