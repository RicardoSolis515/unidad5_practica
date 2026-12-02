async function cargar(){
    const e=document.querySelector('#estado'),c=document.querySelector('#servicios');
    try{const r=await fetch('servicios.json');
        if(!r.ok)throw Error('Datos no disponibles');
        const d=await r.json();e.textContent='';
        c.innerHTML=d.map(s=>`<article class='card'><small>${s.modelo}</small><h2>${s.nombre}</h2><p>${s.descripcion}</p></article>`).join('')}catch(x){
            e.className='error';
            e.textContent='No fue posible cargar los servicios.';
            console.error(x)
        }
    }
    cargar();
