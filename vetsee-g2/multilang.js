const I18N={zh:{workflow:'VETSEE G2 操作流程',spec:'推荐样本',prep:'样本制备',load:'检测步骤',pipette:'需要使用移液器加样',modeRt:'常规操作',modeIns:'仪器操作',time:'判读时间',tMin:'5–10 分钟',readPre:'请在',readSuf:'后读取结果：'},en:{workflow:'VETSEE G2 workflow',spec:'Recommended specimen',prep:'Sample preparation',load:'Test procedures',pipette:'Pipette required',modeRt:'Routine Operation',modeIns:'Instrument Operation',time:'Time',tMin:'5–10 minutes',readPre:'Read the result at ',readSuf:':'},it:{workflow:'Procedura VETSEE G2',spec:'Campione consigliato',prep:'Preparazione campione',load:'Procedura di test',pipette:'Pipetta richiesta',modeRt:'Operazione manuale',modeIns:'Operazione VETSEE G2',time:'Tempo',tMin:'5–10 minuti',readPre:'Leggere il risultato a ',readSuf:':'},es:{workflow:'Flujo VETSEE G2',spec:'Muestra recomendada',prep:'Preparación de muestra',load:'Procedimiento de prueba',pipette:'Se requiere pipeta',modeRt:'Operación manual',modeIns:'Operación VETSEE G2',time:'Tiempo',tMin:'5–10 minutos',readPre:'Lea el resultado a los ',readSuf:':'},th:{workflow:'ขั้นตอน VETSEE G2',spec:'ตัวอย่างที่แนะนำ',prep:'การเตรียมตัวอย่าง',load:'ขั้นตอนการทดสอบ',pipette:'ต้องใช้ปิเปต',modeRt:'การใช้งานทั่วไป',modeIns:'การใช้งาน VETSEE G2',time:'เวลาอ่านผล',tMin:'5–10 นาที',readPre:'อ่านผลการทดสอบที่ ',readSuf:''}};
// 样本 chips 译文（键 = 英文原文，完整忠实翻译）
const CHIP_I18N={
'Secretions from eye conjunctiva, nasal cavities, anus':{zh:'眼结膜、鼻腔、肛门分泌物',it:'Secretioni da congiuntiva oculare, cavità nasali, ano',es:'Secreciones de la conjuntiva ocular, fosas nasales, ano',th:'สารคัดหลั่งจากเยื่อบุตา ช่องจมูก และทวารหนัก'},
'Secretions from eye conjunctiva, nasal cavities or anus':{zh:'眼结膜、鼻腔或肛门分泌物',it:'Secretioni da congiuntiva oculare, cavità nasali o ano',es:'Secreciones de la conjuntiva ocular, fosas nasales o ano',th:'สารคัดหลั่งจากเยื่อบุตา ช่องจมูก หรือทวารหนัก'},
'Secretions from eye conjunctiva or nasal cavities':{zh:'眼结膜或鼻腔分泌物',it:'Secretioni da congiuntiva oculare o cavità nasali',es:'Secreciones de la conjuntiva ocular o fosas nasales',th:'สารคัดหลั่งจากเยื่อบุตาหรือช่องจมูก'},
'Secretions from eye conjunctiva, nasal cavities or mouth':{zh:'眼结膜、鼻腔或口腔分泌物',it:'Secretioni da congiuntiva oculare, cavità nasali o bocca',es:'Secreciones de la conjuntiva ocular, fosas nasales o boca',th:'สารคัดหลั่งจากเยื่อบุตา ช่องจมูก หรือช่องปาก'},
'Secretions from eye conjunctiva or oral cavity':{zh:'眼结膜或口腔分泌物',it:'Secretioni da congiuntiva oculare o cavità orale',es:'Secreciones de la conjuntiva ocular o cavidad oral',th:'สารคัดหลั่งจากเยื่อบุตาหรือช่องปาก'},
'Secretions from eye conjunctiva, nasal, or oral cavities':{zh:'眼结膜、鼻腔或口腔分泌物',it:'Secretioni da congiuntiva oculare, cavità nasali o orali',es:'Secreciones de la conjuntiva ocular, fosas nasales o cavidad oral',th:'สารคัดหลั่งจากเยื่อบุตา ช่องจมูก หรือช่องปาก'},
'Secretions from eye conjunctiva':{zh:'眼结膜分泌物',it:'Secretioni dalla congiuntiva oculare',es:'Secreciones de la conjuntiva ocular',th:'สารคัดหลั่งจากเยื่อบุตา'},
'Serum':{zh:'血清',it:'Siero',es:'Suero',th:'ซีรัม'},
'Plasma':{zh:'血浆',it:'Plasma',es:'Plasma',th:'พลาสมา'},
'Whole blood':{zh:'全血',it:'Sangue intero',es:'Sangre entera',th:'เลือดทั้งเม็ด'},
'Saliva':{zh:'唾液',it:'Saliva',es:'Saliva',th:'น้ำลาย'},
'Cerebrospinal fluid':{zh:'脑脊液',it:'Liquido cerebrospinale',es:'Líquido cefalorraquídeo',th:'น้ำไขสันหลัง'},
'Feces':{zh:'粪便',it:'Feci',es:'Heces',th:'อุจจาระ'},
'Cloacal secretions':{zh:'泄殖腔分泌物',it:'Secretioni cloacali',es:'Secreciones cloacales',th:'สารคัดหลั่งจากช่องทวารร่วม'},
'Ascitic fluid':{zh:'腹水',it:'Liquido ascitico',es:'Líquido ascítico',th:'น้ำในช่องท้อง'},
'Pleural effusion':{zh:'胸腔积液',it:'Versamento pleurico',es:'Derrame pleural',th:'น้ำในช่องเยื่อหุ้มปอด'},
'Fresh whole blood':{zh:'新鲜全血',it:'Sangue intero fresco',es:'Sangre entera fresca',th:'เลือดทั้งเม็ดสด'},
'Anticoagulated whole blood':{zh:'抗凝全血',it:'Sangue intero anticoagulato',es:'Sangre entera anticoagulada',th:'เลือดทั้งเม็ดที่ผ่านสารกันเลือดจับ'}};
// 仪器版英文表中的样本标签；仪器版内容与常规版不是同一组原文，单独维护翻译。
Object.assign(CHIP_I18N,{
'Eye conjunctival secretions':{zh:'眼结膜分泌物',it:'Secrezioni congiuntivali oculari',es:'Secreciones conjuntivales oculares',th:'สารคัดหลั่งจากเยื่อบุตา'},
'Nasal cavity secretions':{zh:'鼻腔分泌物',it:'Secrezioni della cavità nasale',es:'Secreciones de la cavidad nasal',th:'สารคัดหลั่งจากโพรงจมูก'},
'Anal secretions':{zh:'肛门分泌物',it:'Secrezioni anali',es:'Secreciones anales',th:'สารคัดหลั่งจากทวารหนัก'},
'Oral cavity secretions':{zh:'口腔分泌物',it:'Secrezioni della cavità orale',es:'Secreciones de la cavidad oral',th:'สารคัดหลั่งจากช่องปาก'},
'Oral mucosal secretions':{zh:'口腔黏膜分泌物',it:'Secrezioni della mucosa orale',es:'Secreciones de la mucosa oral',th:'สารคัดหลั่งจากเยื่อบุช่องปาก'},
'Cloacal secretions':{zh:'泄殖腔分泌物',it:'Secrezioni cloacali',es:'Secreciones cloacales',th:'สารคัดหลั่งจากช่องทวารร่วม'},
'Serum, Plasma, Whole blood':{zh:'血清、血浆、全血',it:'Siero, plasma, sangue intero',es:'Suero, plasma, sangre entera',th:'ซีรั่ม พลาสมา เลือดสมบูรณ์'},
'Serum, Plasma':{zh:'血清、血浆',it:'Siero, plasma',es:'Suero, plasma',th:'ซีรั่ม พลาสมา'},
'Serum':{zh:'血清',it:'Siero',es:'Suero',th:'ซีรั่ม'},
'Plasma':{zh:'血浆',it:'Plasma',es:'Plasma',th:'พลาสมา'},
'Whole blood':{zh:'全血',it:'Sangue intero',es:'Sangre entera',th:'เลือดสมบูรณ์'},
'Feces':{zh:'粪便',it:'Feci',es:'Heces',th:'อุจจาระ'}
});
const INSTRUMENT_ZH_REPLACEMENTS=[
[/Eye conjunctival secretions/g,'眼结膜分泌物'],[/Nasal cavity secretions/g,'鼻腔分泌物'],[/Anal secretions/g,'肛门分泌物'],[/Oral cavity secretions/g,'口腔分泌物'],[/Oral mucosal secretions/g,'口腔黏膜分泌物'],[/Cloacal secretions/g,'泄殖腔分泌物'],[/Ascitic fluid/g,'腹水'],[/Pleural effusion/g,'胸腔积液'],[/Fresh whole blood/g,'新鲜全血'],[/Anticoagulated whole blood/g,'抗凝全血'],[/Serum/g,'血清'],[/Plasma/g,'血浆'],[/Whole blood/g,'全血'],[/Feces/g,'粪便'],
[/Collect an appropriate specimen using a swab\. The amount collected should be sufficient to cover the whole swab tip\./g,'用拭子采集适量样本，采集量应足以覆盖整个拭子头。'],
[/Collect fresh feces using a swab\. The sample amount should be sufficient to cover approximately 1\/3 to 2\/3 of the swab tip\./g,'用拭子采集新鲜粪便，采集量应足以覆盖拭子头的约 1/3 至 2/3。'],
[/Collect secretions from feline eye conjunctiva with the swab and make the swab wet sufficiently\.?/g,'用拭子采集猫眼结膜分泌物，并将拭子充分润湿。'],
[/Add 10 drops of assay buffer A \(approx\. ?300\s*μL\) into the extraction tube\.?/g,'向提取管中加入 10 滴检测缓冲液 A（约 300 μL）。'],
[/Insert the swab into the extraction tube, agitate thoroughly, then press the bottom of the extraction tube\.?Wait for 2 minutes\.?/g,'将拭子插入提取管，充分搅匀，然后挤压提取管底部。静置 2 分钟。'],
[/Add 8 drops of assay buffer B \(approx\. ?250\s*μL\) to the extraction tube\.?/g,'向提取管中加入 8 滴检测缓冲液 B（约 250 μL）。'],
[/Agitate the swab thoroughly and press the bottom of the extraction tube again\.?Wait for 1 minute\.?/g,'再次充分搅动拭子并挤压提取管底部。静置 1 分钟。'],
[/Insert the swab into the assay buffer tube, agitate thoroughly, and let it stand for 30[–-]60 seconds\./g,'将拭子插入检测缓冲液管中，充分搅匀，静置 30–60 秒。'],
[/Use the liquid supernatant as the test sample\./g,'取液体上清液作为待检样本。'],
[/Collect with a collection tube \(without anticoagulants\)\. Allow blood to clot and centrifuge to obtain serum supernatant\./g,'用采血管（不含抗凝剂）采集，待血液凝固后离心，取血清上清液。'],
[/Collect with a collection tube \(with anticoagulants\)\. Centrifuge to obtain plasma\./g,'用采血管（含抗凝剂）采集，离心后取血浆。'],
[/Collect with an anticoagulant tube and use immediately\./g,'用抗凝管采集，立即使用。'],
[/Transfer 3 drops of the treated sample from the assay buffer tube into the sample well of the test card\.?/g,'将处理后的样本从检测缓冲液管转移 3 滴至检测卡的加样孔中。'],
[/Use a disposable dropper to aspirate the prepared sample\.?(?=\s*$)/gm,'用一次性滴管吸取制备好的样本。'],
[/Add 3 drops of the sample into the sample well of the test card\.?/g,'向检测卡的加样孔中加入 3 滴样本。'],
[/Add 4 drops of the sample into the sample well of the test card\.?/g,'向检测卡的加样孔中加入 4 滴样本。'],
[/Attach the dropper tip to the top/g,'将滴头装到管顶'],
[/Add 4 drops of the treated sample into the sample well\.?/g,'向加样孔中加入 4 滴处理后的样本。'],
[/Use a disposable dropper to aspirate the sample and add 3 drops\s*\(approx\.\s*100\s*μL\)\s*into the sample well of the test card\.?/g,'用一次性滴管吸取样本，向检测卡的加样孔中加入 3 滴（约 100 μL）。'],
[/Use a capillary dropper to add 1 drop\s*\(approx\.\s*10\s*μL\) of the prepared sample into the sample well of the test card\.?/g,'用毛细滴管向检测卡的加样孔中加入 1 滴（约 10 μL）制备好的样本。'],
[/Use a disposable dropper to add 3 drops\s*\(approx\.\s*90\s*μL\) of assay buffer into the same sample well\.?/g,'用一次性滴管向同一加样孔中加入 3 滴（约 90 μL）检测缓冲液。'],
[/Use a capillary dropper to aspirate the collected specimen and add 2 drops\s*\(approx\.\s*20\s*μL\)\s*into the assay buffer tube\.?/g,'用毛细滴管吸取采集的标本，向检测缓冲液管中加入 2 滴（约 20 μL）。'],
[/Use a disposable dropper\s+to aspirate the collected specimen and add 1 drop\s*\(approx\.\s*20\s*μL\)\s*into the assay buffer tube\.?/g,'用一次性滴管吸取采集的标本，向检测缓冲液管中加入 1 滴（约 20 μL）。'],
[/Mix thoroughly to prepare the test sample\.?/g,'充分混匀，制成待检样本。'],
[/Use a disposable dropper to aspirate the prepared sample and add 3 drops\s*\(approx\.\s*100\s*μL\)\s*into the sample well of the test card\.?/g,'用一次性滴管吸取制备好的样本，向检测卡的加样孔中加入 3 滴（约 100 μL）。'],
[/Use a pipette to add (\d+) μL of assay buffer into a centrifuge tube, then add (\d+) μL of specimen into the same centrifuge tube and mix thoroughly\.?/g,'用移液器向离心管中加入 $1 μL 检测缓冲液，再加入 $2 μL 标本，充分混匀。'],
[/Use a pipette to add (\d+) μL of the treated sample into the sample well\.?/g,'用移液器吸取 $1 μL 处理后的样本加入加样孔中。'],
[/Use a pipette to add 1 drop \(approx\. 10 μL\) of the prepared sample into the sample well of the test card\.?/g,'用移液器向检测卡的加样孔中加入 1 滴（约 10 μL）制备好的样本。'],
[/Use a disposable dropper to add 3 drops\s*\(approx\.\s*90\s*μL\) of assay buffer into the same sample well\.?/g,'用一次性滴管向同一加样孔中加入 3 滴（约 90 μL）检测缓冲液。'],
[/Use a pipette to add (\d+) μL of serum or plasma specimen into an assay buffer tube and mix thoroughly\.?/g,'用移液器吸取 $1 μL 血清或血浆标本加入检测缓冲液管中，充分混匀。']
];
function translateInstrumentZh(source){
  let text=String(source||'').replace(/\r/g,'');
  for(const [re,to] of INSTRUMENT_ZH_REPLACEMENTS) text=text.replace(re,to);
  return text;
}
// 判读三条译文（HTML），TIME 辅助译文 = 时间句 + 三条纯文本
const INTERP={
neg:{en:'<b>C line only:</b> Negative.',zh:'<b>仅 C 线：</b>阴性。',it:'<b>Solo linea C:</b> Negativo.',es:'<b>Solo línea C:</b> Negativo.',th:'<b>มีเฉพาะเส้น C:</b> ผลลบ'},
pos:{en:'<b>C and T lines:</b> Positive.',zh:'<b>C 线和 T 线：</b>阳性。',it:'<b>Linee C e T:</b> Positivo.',es:'<b>Líneas C y T:</b> Positivo.',th:'<b>มีเส้น C และ T:</b> ผลบวก'},
inv:{en:'<b>No C line:</b> Invalid. Repeat the test with a new test card.',zh:'<b>无 C 线：</b>无效。请使用新的检测卡重新检测。',it:'<b>Nessuna linea C:</b> Non valido. Ripetere il test con una nuova card.',es:'<b>Sin línea C:</b> No válido. Repita la prueba con una nueva tarjeta.',th:'<b>ไม่มีเส้น C:</b> ไม่สามารถอ่านผลได้ ให้ทำการทดสอบซ้ำด้วยการ์ดทดสอบใหม่'}};
INTERP.multiNeg={en:'<b>C line only:</b> Negative.',zh:'<b>仅 C 线：</b>阴性。',it:'<b>Solo linea C:</b> Negativo.',es:'<b>Solo línea C:</b> Negativo.',th:'<b>มีเฉพาะเส้น C:</b> ผลลบ'};
INTERP.multiPos={en:'<b>C line present with a lower line:</b> Positive.',zh:'<b>C 线与下方检测线同时出现：</b>阳性。',it:'<b>Linea C presente insieme a una linea sottostante:</b> Positivo.',es:'<b>Línea C presente junto con una línea inferior:</b> Positivo.',th:'<b>มีเส้น C และเส้นตรวจด้านล่างปรากฏ:</b> ผลบวก'};
INTERP.toxogmPos={en:'<b>C line with a G or M line:</b> Positive.',zh:'<b>C 线与 G 线或 M 线同时出现：</b>阳性。',it:'<b>Linea C insieme alla linea G o M:</b> Positivo.',es:'<b>Línea C junto con una línea G o M:</b> Positivo.',th:'<b>มีเส้น C พร้อมกับเส้น G หรือ M:</b> ผลบวก'};
INTERP.multiInv={en:'<b>No C line:</b> Invalid. Repeat the test with a new test card.',zh:'<b>无 C 线：</b>无效。请使用新的检测卡重新检测。',it:'<b>Nessuna linea C:</b> Non valido. Ripetere il test con una nuova card.',es:'<b>Sin línea C:</b> No válido. Repita la prueba con una nueva tarjeta.',th:'<b>ไม่มีเส้น C:</b> ไม่สามารถอ่านผลได้ ให้ทำการทดสอบซ้ำด้วยการ์ดทดสอบใหม่'};
const CLOCK_SVG='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const stripTags=s=>String(s).replace(/<[^>]+>/g,'');
const timeEsText=l=>`${I18N[l].readPre}${I18N[l].tMin}${I18N[l].readSuf}\n${stripTags(INTERP.neg[l])}\n${stripTags(INTERP.pos[l])}\n${stripTags(INTERP.inv[l])}`;
function translateChips(){document.querySelectorAll('.spec-line .chip').forEach(ch=>{const en=ch.dataset.en||ch.textContent;const direct=CHIP_I18N[en]?.[lang];if(direct){ch.textContent=direct;return}const parts=en.split(/\s*,\s*/);ch.textContent=parts.map(part=>CHIP_I18N[part]?.[lang]||part).join(lang==='zh'?'、':', ')})}
function rebuildReadLine(){document.querySelectorAll('.read-line').forEach(el=>{const t=I18N[lang];el.innerHTML=`${t.readPre}<span class="tpill-big">${CLOCK_SVG}${t.tMin}</span>${t.readSuf}`})}
let lang='en';
function applyLanguage(){const t=I18N[lang];document.documentElement.lang=lang==='zh'?'zh-CN':lang;if(search.value.trim())document.querySelector('#resultTitle').textContent=`Results for “${search.value.trim()}”`;const countText=document.querySelector('#count').textContent;const countMatch=countText.match(/\d+/);if(countMatch)document.querySelector('#count').textContent=`${countMatch[0]} item${countMatch[0]==='1'?'':'s'}`;document.querySelector('#wfTitle').textContent=t.workflow;document.querySelectorAll('.grp-head label,.sec-head label').forEach(el=>{if(el.textContent.includes('SPECIMEN')||el.textContent.includes('样本'))el.textContent=t.spec;if(el.textContent.includes('PREPARATION')||el.textContent.includes('制备'))el.textContent=t.prep;if(el.textContent.includes('PROCEDURES')||el.textContent.includes('检测步骤'))el.textContent=t.load;if(el.textContent.includes('TIME')||el.textContent.includes('判读时间'))el.textContent=t.time});document.querySelectorAll('.pipette-tag').forEach(el=>el.textContent=lang==='en'?'PIPETTE REQUIRED':'PIPETTE REQUIRED · '+t.pipette);document.querySelectorAll('[data-ml]').forEach(el=>{const v=t[el.dataset.ml];if(v)el.textContent=v});document.querySelectorAll('[data-ml-interp]').forEach(el=>{el.innerHTML=(INTERP[el.dataset.mlInterp]&&INTERP[el.dataset.mlInterp][lang])||INTERP[el.dataset.mlInterp].en});translateChips();rebuildReadLine()}
const TRANSLATION_HEADINGS=['Eye conjunctival secretions','Nasal cavity secretions','Anal secretions','Oral cavity secretions','Oral mucosal secretions','Cloacal secretions','Ascitic fluid','Pleural effusion','Whole blood','Serum','Plasma','Feces','Saliva','Cerebrospinal fluid','眼结膜分泌物','鼻腔分泌物','肛门分泌物','口腔分泌物','口腔黏膜分泌物','泄殖腔分泌物','腹水','胸腔积液','全血','血清','血浆','粪便','唾液','脑脊液'];
const splitTranslatedLines=text=>{
  const heads=TRANSLATION_HEADINGS.map(v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length).join('|');
  return String(text||'').replace(new RegExp(`\\s+(?=(?:${heads}):)`,'gi'),'\n').split(/\n/);
};
function renderTranslatedContent(box,text){
  const structured=!!box.closest('.card,.cardD')&&!box.closest('.time-sec')&&!box.classList.contains('wf-es');
  if(!structured){box.textContent=text;return}
  const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const lines=splitTranslatedLines(text),parts=[];let block=null;
  lines.forEach(line=>{
    const heading=line.trim().match(/^([^:\n]+):\s*$/);
    const step=line.trim().match(/^(\d+)\.\s*(.*)$/);
    if(heading){block={heading:heading[1],steps:[]};parts.push(block)}
    else if(step&&block)block.steps.push([step[1],step[2]])
    else if(line.trim()&&block)block.steps.push(['',line.trim()]);
    else if(line.trim())parts.push({heading:'',steps:[['',line.trim()]]});
  });
  box.innerHTML=parts.map(part=>`${part.heading?`<div class="es-sample"><b>${esc(part.heading)}:</b>`:''}${part.steps.map(step=>`<div class="es-step">${step[0]?`<span class="es-step-no">${esc(step[0])}.</span>`:''}<span>${esc(step[1])}</span></div>`).join('')}${part.heading?'</div>':''}`).join('');
}
function setTranslatedBox(box,text){if(!box)return;box.dataset.fullText=text||'';renderTranslatedContent(box,text||'')}
function renderCardDSectionTranslations(sec,translated){
  sec.querySelectorAll('.es-generated').forEach(box=>box.remove());
  const master=sec.querySelector('.es-master');
  if(!master)return;
  master.dataset.fullText=translated||'';
  master.textContent='';
  const lines=splitTranslatedLines(translated||''),sections=[];let current=null;
  lines.forEach(line=>{
    const heading=line.trim().match(/^([^:\n]+):\s*$/);
    if(heading){current={heading:heading[1].trim(),lines:[line]};sections.push(current)}
    else if(current&&line.trim())current.lines.push(line);
  });
  const heads=[...sec.querySelectorAll('.substep[data-spec]')];
  if(!heads.length){setTranslatedBox(master,translated);return}
  const body=sec.querySelector('.body.steps');
  sections.forEach((part,i)=>{
    const head=heads[i];if(!head)return;
    const box=document.createElement('div');box.className='es es-generated';box.hidden=true;box.dataset.sampleKey=head.dataset.spec;box.dataset.fullText=part.lines.join('\n');
    renderTranslatedContent(box,box.dataset.fullText);
    let end=head;
    while(end.nextElementSibling&&!end.nextElementSibling.classList.contains('substep'))end=end.nextElementSibling;
    body.insertBefore(box,end.nextElementSibling);
  });
  master.hidden=true;
}
function translateVisibleInstrumentSection(card,box,chipKey){
  const nodes=[...box.closest('.sec').querySelectorAll('.substep[data-spec],.cont[data-spec],.st[data-spec]')].filter(el=>!el.hidden&&el.dataset.spec.split(/\s+/).includes(chipKey));
  if(!nodes.length)return false;
  const source=nodes.map(el=>el.textContent.trim()).join('\n');
  renderTranslatedContent(box,translateInstrumentZh(source));
  return true;
}
function applyContentTranslations(){document.querySelectorAll('.card,.cardD').forEach(card=>{card.querySelectorAll('.es-generated').forEach(b=>b.remove());card.querySelectorAll('.es').forEach(b=>{b.textContent='';delete b.dataset.fullText});const item=items.find(x=>String(x.uid)===card.dataset.uid);if(item&&lang!=='en'){const sources=card.classList.contains('cardD')?(card.querySelector('.time-sec')?[displayPrep(item),displayLoad(item),timeEsText(lang)]:[displayPrep(item),displayLoad(item)]):[item.s,item.prep,item.load];const boxes=card.querySelectorAll('.es-master,.time-sec .es,.card:not(.cardD) .es');sources.forEach((source,i)=>{const translated=source===timeEsText(lang)?source:(lang==='zh'&&card.classList.contains('cardD')?translateInstrumentZh(source):findTranslation(source));const box=boxes[i];if(!translated||!box)return;if(card.classList.contains('cardD')&&!box.closest('.time-sec'))renderCardDSectionTranslations(box.closest('.sec'),translated);else setTranslatedBox(box,translated)})}});document.querySelectorAll('.card .grp,.cardD .sec').forEach(g=>{const btn=g.querySelector('.es-btn'),hasText=[...g.querySelectorAll('.es')].some(b=>b.textContent.trim());if(btn)btn.hidden=!hasText})}
// 双页跳转：输入只同步文本，回车才搜索跳转；放大镜图标=搜索按钮；清除/返回/快选即时
const search2=document.querySelector('#search2'),homeView=document.querySelector('#homeView'),resView=document.querySelector('#resView');
function syncInputs(v){search.value=v;search2.value=v;document.querySelector('#clear').hidden=!v;document.querySelector('#clear2').hidden=!v}
function runQuery(v){syncInputs(v);render(v);applyLanguage();applyContentTranslations();refreshWorkflowAux()}
const bindSearch=inp=>{inp.oninput=()=>syncInputs(inp.value);inp.onkeydown=e=>{if(e.key==='Enter')runQuery(inp.value)}};
bindSearch(search);bindSearch(search2);
document.querySelectorAll('.searchbox .go').forEach(btn=>btn.onclick=()=>runQuery(btn.closest('.searchbox').querySelector('input').value));
document.querySelector('#clear').onclick=()=>runQuery('');
document.querySelector('#clear2').onclick=()=>runQuery('');
document.querySelector('#back').onclick=()=>runQuery('');
const quickRow=document.querySelector('#quickRow');if(quickRow)quickRow.onclick=e=>{if(e.target.tagName!=='BUTTON')return;[...e.target.parentElement.children].forEach(b=>b.classList.toggle('on',b===e.target));runQuery(e.target.textContent)};
// 首页模式入口卡：常规/仪器二选一（仅选中态，搜索范围由数据侧划分）
const modeCards=[...document.querySelectorAll('#modeCards .mode-card')];
const allModeItems=items.slice();
const routineItems=allModeItems.filter(x=>!x.productNo);
const instrumentItems=allModeItems.filter(x=>!!x.productNo);
window.__allModeItems=allModeItems;
window.__instrumentItems=instrumentItems;
function applyOperationMode(mode){operationMode=mode==='ins'?'instrument':'routine';document.querySelector('#workflowView').hidden=operationMode!=='instrument';const selected=mode==='ins'?instrumentItems:routineItems;items.splice(0,items.length,...selected);render(search.value)}
modeCards.forEach(c=>c.onclick=()=>{modeCards.forEach(x=>x.classList.toggle('sel',x===c));applyOperationMode(c.dataset.mode)});
applyOperationMode('rt');
// 自绘语言下拉（首页 + 结果页各一枚，禁用原生 select）
const langBtns=[...document.querySelectorAll('.lang-btn')],langMenus=[...document.querySelectorAll('.lang-menu')];
const LANG_TAG={en:'EN',zh:'中文',it:'IT',es:'ES',th:'TH'};
langBtns.forEach(b=>b.onclick=e=>{e.stopPropagation();const m=b.parentElement.querySelector('.lang-menu');langMenus.forEach(x=>{if(x!==m)x.hidden=true});m.hidden=!m.hidden});
document.addEventListener('click',e=>{if(!e.target.closest('.lang'))langMenus.forEach(m=>m.hidden=true)});
langMenus.forEach(m=>m.addEventListener('click',e=>{const b=e.target.closest('button[data-lang]');if(!b)return;langMenus.forEach(x=>x.hidden=true);setLang(b.dataset.lang)}));
function setLang(v){lang=v;langBtns.forEach(b=>b.textContent=LANG_TAG[v]||v.toUpperCase());langMenus.forEach(m=>m.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.lang===v)));runQuery(search.value)}
const renderQuery=runQuery;runQuery=v=>{renderQuery(v);document.querySelector('#resultTitle').textContent=v.trim();const n=document.querySelector('#count').textContent.match(/\d+/);if(n)document.querySelector('#count').textContent=`${n[0]} product${n[0]==='1'?'':'s'}`}
applyLanguage();
applyContentTranslations();
langMenus.forEach(m=>m.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.lang===lang)));
document.documentElement.lang='en';

function findTranslation(source){if(window.translations?.[source]?.[lang])return window.translations[source][lang];const normalized=normalizeText(source).replace(/\s+/g,' ').trim();const hit=Object.entries(window.translations||{}).find(([key])=>normalizeText(key).replace(/\s+/g,' ').trim()===normalized);if(hit?.[1]?.[lang])return hit[1][lang];return lang==='zh'?translateInstrumentZh(source):''}
function syncEsButtons(){document.querySelectorAll('.card .grp,.cardD .sec').forEach(g=>{const btn=g.querySelector('.es-btn'),box=g.querySelector('.es');if(btn)btn.hidden=!box||!box.textContent})}
function refreshAuxiliaryTranslations(){document.querySelectorAll('.card').forEach(card=>{card.querySelectorAll('.es').forEach(b=>{b.textContent='';delete b.dataset.fullText});const item=items.find(x=>String(x.uid)===card.dataset.uid);if(!item||lang==='en')return;[item.s,item.prep,item.load].forEach((source,i)=>{const translated=findTranslation(source),box=card.querySelectorAll('.es')[i];if(translated&&box)setTranslatedBox(box,translated)})});syncEsButtons()}
refreshAuxiliaryTranslations();
const workflowAux={
zh:['打开 VETSEE G2 干式免疫分析仪。','使用 VETSEE G2 扫描仪扫描盒内标签或包装袋标签上的二维码，导入校准曲线。','从铝箔袋中取出检测卡。','将检测卡插入 VETSEE G2。','按照上方所选产品的“检测步骤”部分加入制备好的样本。','将检测卡推至卡槽最里端。','在屏幕上点击“Standard Test”开始检测。详细操作请参阅 VETSEE G2 操作手册。','按照上方所选产品的“检测步骤”部分加入制备好的样本。','等待 5–10 分钟，然后将检测卡推至卡槽最里端。','在屏幕上点击“Quick Test”开始检测。'],
it:['Accendere VETSEE G2.','Utilizzare lo scanner VETSEE G2 per scansionare il codice QR sull’etichetta interna della scatola o sull’etichetta della busta, per importare la curva di calibrazione.','Rimuovere la card dal sacchetto di alluminio.','Inserire la card in VETSEE G2.','Aggiungere il campione preparato secondo la sezione TEST PROCEDURES del prodotto selezionato sopra.','Spingere la card fino in fondo allo slot.','Toccare “Standard Test” sullo schermo per avviare il test. Per istruzioni dettagliate, consultare il manuale operativo VETSEE G2.','Aggiungere il campione preparato secondo la sezione TEST PROCEDURES del prodotto selezionato sopra.','Attendere 5–10 minuti, quindi spingere la card fino in fondo allo slot per card.','Toccare “Quick Test” sullo schermo per avviare il test.'],
es:['Encienda VETSEE G2.','Use el escáner VETSEE G2 para escanear el código QR de la etiqueta interior de la caja o de la etiqueta de la bolsa, e importar la curva de calibración.','Retire la tarjeta de la bolsa de aluminio.','Inserte la tarjeta en VETSEE G2.','Añada la muestra preparada según la sección TEST PROCEDURES del producto seleccionado arriba.','Empuje la tarjeta hasta el fondo de la ranura.','Toque “Standard Test” en la pantalla para iniciar la prueba. Para instrucciones detalladas, consulte el manual de operación VETSEE G2.','Añada la muestra preparada según la sección TEST PROCEDURES del producto seleccionado arriba.','Espere 5–10 minutos y luego empuje la tarjeta hasta el fondo de la ranura para tarjetas.','Toque “Quick Test” en la pantalla para iniciar la prueba.'],
th:['เปิด VETSEE G2','ใช้เครื่องสแกน VETSEE G2 สแกนรหัส QR บนฉลากด้านในของกล่องหรือฉลากของซอง เพื่อนำเข้าเส้นโค้งการสอบเทียบ','นำการ์ดทดสอบออกจากซองฟอยล์','ใส่การ์ดเข้า VETSEE G2','เติมตัวอย่างที่เตรียมไว้ตามส่วน TEST PROCEDURES ของผลิตภัณฑ์ที่เลือกไว้ด้านบน','ดันการ์ดเข้าไปจนสุดช่อง','แตะ “Standard Test” บนหน้าจอเพื่อเริ่มการทดสอบ โปรดดูคำแนะนำโดยละเอียดในคู่มือการใช้งาน VETSEE G2','เติมตัวอย่างที่เตรียมไว้ตามส่วน TEST PROCEDURES ของผลิตภัณฑ์ที่เลือกไว้ด้านบน','รอ 5–10 นาที แล้วดันการ์ดเข้าไปจนสุดช่องใส่การ์ด','แตะ “Quick Test” บนหน้าจอเพื่อเริ่มการทดสอบ']};
function refreshWorkflowAux(){const boxes=document.querySelectorAll('.workflow-shared .flow-step .es,.mode-pane li .es');boxes.forEach(b=>b.textContent='');if(lang!=='en'){const a=workflowAux[lang]||[];let i=0;boxes.forEach(box=>{if(a[i])box.textContent=a[i++]})}document.querySelectorAll('.workflow-shared,.mode-pane').forEach(block=>{const btn=block.querySelector('.es-btn');if(btn)btn.hidden=lang==='en'||![...block.querySelectorAll('.es')].some(b=>b.textContent)})}
refreshWorkflowAux();
// 模式选项卡：Standard / Quick 二选一，点谁显示谁
document.addEventListener('click',e=>{const tab=e.target.closest('.mode-tab');if(!tab)return;document.querySelectorAll('.mode-tab').forEach(x=>x.classList.toggle('on',x===tab));document.querySelectorAll('.mode-pane').forEach(p=>p.hidden=p.dataset.pane!==tab.dataset.mode)});
// 地球图标切换辅助译文（产品卡片：单节；仪器流程：整块）
document.addEventListener('click',e=>{
  const es=e.target.closest('.es-btn');
  if(es){const host=es.closest('.grp,.sec,.workflow-shared,.mode-pane');if(!host)return;const boxes=[...host.querySelectorAll('.es')].filter(b=>b.textContent&&!b.classList.contains('es-master'));if(!boxes.length)return;const card=host.closest('.cardD');const activeChip=card?.querySelector('.spec-line .chip.on');const key=activeChip?.dataset.chip;const allowed=boxes.filter(b=>!key||!b.dataset.sampleKey||b.dataset.sampleKey.split(/\s+/).includes(key));const show=allowed.some(b=>b.hidden);boxes.forEach(b=>b.hidden=show?!allowed.includes(b):true);es.classList.toggle('active',show)}
});
// 样本 chips 切换：腹水/胸腔积液与血清/血浆/全血分别显示对应的制备和检测步骤
function filterTranslatedBox(box, selectedLabel, active, card){
  if(!box)return;
  if(!box.dataset.fullText)box.dataset.fullText=box.textContent;
  const full=box.dataset.fullText;
  if(!active){renderTranslatedContent(box,full);return}
  const translatedLabel=CHIP_I18N[selectedLabel]?.[lang]||selectedLabel;
  const wanted=[selectedLabel,translatedLabel].filter(Boolean).map(v=>normalizeText(v).replace(/\s+/g,' ').trim().toLowerCase());
  const lines=splitTranslatedLines(full),sections=[];let current=null;
  lines.forEach(line=>{
    const m=line.trim().match(/^([^:\n]+):\s*$/);
    if(m){current={heading:m[1].trim(),lines:[line]};sections.push(current)}
    else if(current)current.lines.push(line);
  });
  const hit=sections.find(section=>{
    const heading=normalizeText(section.heading).replace(/\s+/g,' ').trim().toLowerCase();
    return wanted.some(label=>heading===label||heading.includes(label)||label.includes(heading));
  });
  if(hit&&card){
    const key=chipSpecKey(selectedLabel);
    const visible=[...card.querySelectorAll('.cont[data-spec],.st[data-spec]')].filter(el=>!el.hidden&&el.dataset.spec.split(/\s+/).includes(key)).length;
    const translatedSteps=hit.lines.filter(line=>/^\s*\d+\.\s*/.test(line));
    if(visible&&translatedSteps.length>visible){
      let kept=0;hit.lines=hit.lines.filter(line=>!/^\s*\d+\.\s*/.test(line)||kept++<visible);
    }
  }
  renderTranslatedContent(box,hit?hit.lines.join('\n'):full);
}
function filterCardBySample(card, chipKey, active, selectedLabel){
  card.querySelectorAll('.substep[data-spec],.cont[data-spec]').forEach(el=>{
    const matches=el.dataset.spec.split(/\s+/).includes(chipKey);
    el.hidden=active&&!matches;
    const label=el.querySelector('b');
    if(label){
      if(!label.dataset.defaultLabel)label.dataset.defaultLabel=label.textContent;
      if(active&&matches&&selectedLabel){
        const original=label.dataset.defaultLabel.toLowerCase();
        if(original.includes('ascitic fluid or pleural effusion'))label.textContent=`${selectedLabel}:`;
        else if(original.includes('serum, plasma, or whole blood specimen')||el.dataset.spec.split(/\s+/).length>1)label.textContent=`${selectedLabel} specimen:`;
      }else label.textContent=label.dataset.defaultLabel;
      label.hidden=false;
    }
  });
  card.querySelectorAll('.es').forEach(box=>{
    if(box.classList.contains('es-master')){box.hidden=true;return}
    if(box.dataset.sampleKey){
      const matches=box.dataset.sampleKey.split(/\s+/).includes(chipKey);
      const translateOn=box.closest('.sec')?.querySelector('.es-btn')?.classList.contains('active');
      box.hidden=!(translateOn&&(!active||matches));
      if(active&&matches&&lang==='zh'){
        const sec=box.closest('.sec');
        const nodes=[...(sec?sec.querySelectorAll('.cont[data-spec],.st[data-spec]'):[])].filter(el=>!el.hidden&&el.dataset.spec.split(/\s+/).includes(chipKey));
        renderTranslatedContent(box,translateInstrumentZh(nodes.map(el=>el.textContent.trim()).join('\n')));
      }else if(!active)renderTranslatedContent(box,box.dataset.fullText||'');
    }else if(lang==='zh'&&active&&!translateVisibleInstrumentSection(card,box,chipKey))filterTranslatedBox(box,selectedLabel,active,card);
    else if(lang!=='zh'||!active)filterTranslatedBox(box,selectedLabel,active,card);
  });
}
document.addEventListener('click',e=>{
  const chip=e.target.closest('.chip[data-chip]');
  if(!chip)return;
  const card=chip.closest('.cardD');if(!card)return;
  const on=!chip.classList.contains('on');
  card.querySelectorAll('.spec-line .chip[data-chip]').forEach(c=>c.classList.toggle('on',c===chip&&on));
  filterCardBySample(card,chip.dataset.chip,on,chip.dataset.en||chip.textContent.trim());
});

