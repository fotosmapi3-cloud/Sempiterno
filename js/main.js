(async function(){
  const data = await (await fetch('products.json')).json();
  const {config, familias, productos} = data;
  const grid = document.getElementById('grid');
  const filtros = document.getElementById('filtros');
  const ig = 'https://instagram.com/' + config.instagram;
  document.getElementById('ig-link').href = ig;
  document.getElementById('ig-foot').href = ig;
  document.getElementById('ciudad').textContent = config.ciudad;

  function contacto(p){
    const titulo = 'Collar ' + p.nombre + (p.detalle ? ' (' + p.detalle + ')' : '');
    const msg = 'Hola! Quería consultar por el ' + titulo + '.';
    if(config.whatsapp) return 'https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(msg);
    return 'https://ig.me/m/' + config.instagram;
  }
  const money = n => '$' + Number(n).toLocaleString('es-AR');

  function render(fam){
    grid.innerHTML = '';
    productos.filter(p => !fam || p.familia === fam).forEach(p => {
      const agotado = p.stock === 0;
      const el = document.createElement('article');
      el.className = 'card' + (agotado ? ' agotado' : '');
      let badge = '';
      if(agotado) badge = '<span class="badge">Agotado</span>';
      else if(p.stock === 1) badge = '<span class="badge">Última unidad</span>';
      const stock = (!agotado && p.stock > 1) ? '<p class="stock">Quedan ' + p.stock + '</p>' : '';
      const precio = p.precio ? '<p class="precio">' + money(p.precio) + '</p>' : '';
      el.innerHTML =
        '<div class="foto"><img loading="lazy" src="' + p.foto + '" alt="Collar ' + p.nombre + (p.detalle ? ', ' + p.detalle : '') + '">' + badge + '</div>' +
        '<div class="info"><h3>Collar ' + p.nombre + (p.detalle ? '<small>' + p.detalle + '</small>' : '') + '</h3>' +
        '<p class="frase">' + p.frase + '</p>' + precio + stock +
        '<a class="btn" target="_blank" rel="noopener" href="' + contacto(p) + '">' + (agotado ? 'Agotado' : 'Consultar por WhatsApp') + '</a></div>';
      grid.appendChild(el);
    });
  }
  ['Todos'].concat(familias).forEach((f,i) => {
    const b = document.createElement('button');
    b.textContent = f; if(i === 0) b.className = 'on';
    b.onclick = () => { filtros.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); render(i === 0 ? null : f); };
    filtros.appendChild(b);
  });
  render(null);
})();
