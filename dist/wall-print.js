// The same canvas is the on-screen edition and the downloadable print.
function wallPrint(name, elapsedMs, entries, night) {
  const canvas = $('wallPrint');
  const ctx = canvas.getContext('2d');
  const save = $('printSave');
  const ink = $('printInk');
  const palettes = [['#243e34','#fbf7ee','#efb588'], ['#242f3b','#fbf7ee','#e2c19f']];
  let palette = night ? 1 : 0;
  const cols = entries.length === 1 ? 1 : 2;
  const rows = Math.ceil(entries.length / cols);
  canvas.width = 800;
  canvas.height = 315 + rows * 260 + 70;
  const elapsed = fmt(Math.floor(elapsedMs / 1000));
  canvas.setAttribute('aria-label', name + ', ' + elapsed + ' session time. ' +
    entries.map(e => e.title + ', ' + fmt(Math.floor(e.ms / 1000))).join('. '));
  canvas.scrollIntoView({block:'nearest'});
  const images = new Map();
  function illustration(entry) {
    const tile = exerciseSketches.get(entry.id);
    if (!tile) return Promise.resolve(null);
    if (!images.has(tile.atlas)) {
      const img = new Image();
      img.src = tile.atlas;
      images.set(tile.atlas, img.decode().then(() => img).catch(() => null));
    }
    return images.get(tile.atlas).then(img => img && {img,crop:tile.crop});
  }
  function draw(tiles) {
    const [bg,fg,accent] = palettes[palette];
    ctx.fillStyle = bg;
    ctx.fillRect(0,0,canvas.width,canvas.height);
    function label(text,x,y,font,color,align='center',max=730) {
      ctx.textAlign=align;ctx.font=font;ctx.fillStyle=color;ctx.fillText(text,x,y,max);
    }
    label('Layover.',40,54,'bold 36px Georgia',fg,'left');
    label('Session complete',760,52,'25px Arial',fg,'right');
    label(elapsed,400,190,'italic 144px Georgia',accent);
    label(name,400,253,'48px Georgia',fg);
    ctx.fillStyle=accent;ctx.fillRect(40,280,720,2);
    entries.forEach((entry,i) => {
      const center = cols === 1 || (i === entries.length-1 && entries.length%2) ? 400 : 215+(i%2)*370;
      const top = 310+Math.floor(i/cols)*260;
      const tile = tiles[i];
      if (tile) {
        const [,,w,h]=tile.crop, scale=Math.min(320/w,164/h);
        ctx.drawImage(tile.img,...tile.crop,center-w*scale/2,top+(164-h*scale)/2,w*scale,h*scale);
      }
      label(fmt(Math.floor(entry.ms/1000)),center,top+207,'italic 44px Georgia',accent);
      label(entry.title,center,top+237,'26px Georgia',fg,'center',350);
    });
    ctx.fillStyle=accent;ctx.fillRect(40,canvas.height-42,720,2);
  }
  $('printPanel').scrollTop=0;
  $('printStatus').textContent='';
  save.disabled=true;
  ink.disabled=true;
  draw([]);
  const generation = Symbol();
  canvas.printGeneration=generation;
  Promise.all(entries.map(illustration)).then(tiles => {
    if(canvas.printGeneration!==generation)return;
    draw(tiles);save.disabled=false;ink.disabled=false;
    ink.onclick=()=>{palette=1-palette;draw(tiles)};
  });
  save.onclick=()=>canvas.toBlob(blob=>{
    if(!blob){$('printStatus').textContent='Could not save the print. Try again.';return}
    const link=document.createElement('a'), url=URL.createObjectURL(blob);
    link.href=url;link.download='layover-'+name.toLowerCase().replaceAll(' ','-')+'.png';
    link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  },'image/png');
}
