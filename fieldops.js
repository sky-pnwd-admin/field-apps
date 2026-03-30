var tab = 'tb';
var attendees = [{n:'',r:''}];
var items = [{d:'',q:'',s:''}];

var PROJECTS = ['— Select Project —','Arhaus — Tigard (Graycor)','Clark County Jail (Lydig)','Toyota (Clune)','Altitude PDX (Altitude Built)','Tractor Supply Redmond (ECS)','Grand Prix Motors (T.J. Nisbet)','Other / Not Listed'];
var INC_TYPES = ['Near-Miss','First Aid Only','Recordable Injury','Property Damage','Environmental Incident','Security Incident','Other'];
var ROOT_CAUSES = ['Human Error','Unsafe Condition','Equipment Failure','Inadequate Training','Procedure Not Followed','Environmental Condition','Unknown / Under Investigation'];
var MEDICAL = ['None Required','On-Site First Aid Administered','Off-Site Medical Visit','911 Called — EMS Responded','Hospital Transport Required'];
var LOG_TYPES = ['Check-Out','Check-In','Daily Inventory','Damage / Loss Report'];

function v(id){var e=document.getElementById(id);return e?e.value.trim():'';}
function fmtD(d){if(!d)return'';var p=d.split('-');return p.length===3?p[1]+'/'+p[2]+'/'+p[0]:d;}
function fmtT(t){if(!t)return'';var p=t.split(':');var h=parseInt(p[0]);var m=p[1];return(h%12||12)+':'+m+(h<12?'AM':'PM');}

function pSel(id){
  return '<select id="'+id+'" class="finp">'+PROJECTS.map(function(o){return'<option>'+o+'</option>';}).join('')+'</select>';
}
function mkSel(id,opts){
  return '<select id="'+id+'" class="finp">'+opts.map(function(o){return'<option>'+o+'</option>';}).join('')+'</select>';
}
function row(lbl,inp){return'<div class="frow"><div class="flbl">'+lbl+'</div>'+inp+'</div>';}
function inp(id,ph,type){return'<input id="'+id+'" class="finp" type="'+(type||'text')+'" placeholder="'+(ph||'')+'">';}
function ta(id,ph,rows){return'<textarea id="'+id+'" class="finp" placeholder="'+(ph||'')+'" rows="'+(rows||3)+'"></textarea>';}

function switchTab(t, el) {
  tab = t;
  document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active');});
  el.classList.add('active');
  attendees = [{n:'',r:''}];
  items = [{d:'',q:'',s:''}];
  var sm = document.getElementById('statusMsg');
  if(sm) sm.className = 'status-msg';
  render();
  window.scrollTo(0,0);
}

function clearForm() {
  attendees = [{n:'',r:''}];
  items = [{d:'',q:'',s:''}];
  render();
  var sm = document.getElementById('statusMsg');
  if(sm) sm.className = 'status-msg';
  window.scrollTo(0,0);
}

function escH(s){
  return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function renderAttendees(){
  var h = '<div class="list-header att-grid">'
    +'<div class="list-col-hdr">Printed Name</div>'
    +'<div class="list-col-hdr">Company / Role</div>'
    +'<div></div></div>';
  attendees.forEach(function(a,i){
    h += '<div class="list-row att-grid">'
      +'<input class="li" type="text" placeholder="Full name" value="'+escH(a.n)+'" oninput="attendees['+i+'].n=this.value">'
      +'<input class="li" type="text" placeholder="Company / Role" value="'+escH(a.r)+'" oninput="attendees['+i+'].r=this.value">'
      +'<button class="rm-btn" onclick="rmAtt('+i+')" title="Remove">&#x2212;</button>'
      +'</div>';
  });
  h += '<button class="add-btn" onclick="addAtt()">+ Add Attendee</button>';
  return h;
}

function renderItems(){
  var h = '<div class="list-header item-grid">'
    +'<div class="list-col-hdr">Item / Tool Name</div>'
    +'<div class="list-col-hdr">Qty</div>'
    +'<div class="list-col-hdr">Serial / ID</div>'
    +'<div></div></div>';
  items.forEach(function(it,i){
    h += '<div class="list-row item-grid">'
      +'<input class="li" type="text" placeholder="Item or tool name" value="'+escH(it.d)+'" oninput="items['+i+'].d=this.value">'
      +'<input class="li sm" type="text" placeholder="Qty" value="'+escH(it.q)+'" oninput="items['+i+'].q=this.value">'
      +'<input class="li" type="text" placeholder="Serial / Asset ID" value="'+escH(it.s)+'" oninput="items['+i+'].s=this.value">'
      +'<button class="rm-btn" onclick="rmItem('+i+')" title="Remove">&#x2212;</button>'
      +'</div>';
  });
  h += '<button class="add-btn" onclick="addItem()">+ Add Item</button>';
  return h;
}

function addAtt(){attendees.push({n:'',r:''});document.getElementById('attendeeList').innerHTML=renderAttendees();}
function rmAtt(i){if(attendees.length>1){attendees.splice(i,1);}else{attendees=[{n:'',r:''}];}document.getElementById('attendeeList').innerHTML=renderAttendees();}
function addItem(){items.push({d:'',q:'',s:''});document.getElementById('itemList').innerHTML=renderItems();}
function rmItem(i){if(items.length>1){items.splice(i,1);}else{items=[{d:'',q:'',s:''}];}document.getElementById('itemList').innerHTML=renderItems();}

function render(){
  var h = '';
  if(tab==='tb'){
    h += '<span class="sec-label">Project & Meeting Info</span>'
      +'<div class="card">'
      +row('Project',pSel('tb_project'))
      +row('Address',inp('tb_addr','Job site address'))
      +row('GC / Prime',inp('tb_gc','General contractor name'))
      +'</div>'
      +'<div class="two-col">'
      +'<div class="card">'+row('Meeting #',inp('tb_num','e.g. 018'))+'</div>'
      +'<div class="card">'+row('Date',inp('tb_date','','date'))+'</div>'
      +'</div>'
      +'<div class="card">'+row('Location',inp('tb_loc','City, State'))+'</div>'
      +'<div class="two-col">'
      +'<div class="card">'+row('Chair',inp('tb_chair','Foreman / supervisor name'))+'</div>'
      +'<div class="card">'+row('Notes By',inp('tb_notedby','Name of note-taker'))+'</div>'
      +'</div>'
      +'<div class="two-col">'
      +'<div class="card">'+row('Start Time',inp('tb_start','','time'))+'</div>'
      +'<div class="card">'+row('Finish Time',inp('tb_finish','','time'))+'</div>'
      +'</div>'
      +'<span class="sec-label">Agenda / Topics Discussed</span>'
      +'<div class="card">'+row('Topics',ta('tb_topics','1. Fall protection awareness\n2. PPE requirements\n3. Silica dust controls\n4.',6))+'</div>'
      +'<span class="sec-label">Key Points & Comments</span>'
      +'<div class="card">'+row('Comments',ta('tb_comments','Key takeaways, decisions, and points emphasized...',4))+'</div>'
      +'<span class="sec-label">Corrective Actions / Follow-Up Items</span>'
      +'<div class="card">'+row('Actions',ta('tb_actions','Item — Responsible party — Due date...',3))+'</div>'
      +'<span class="sec-label">Attendees</span>'
      +'<div class="card"><div class="list-wrap" id="attendeeList">'+renderAttendees()+'</div></div>';
  }
  else if(tab==='ewa'){
    h += '<span class="sec-label">EWA Info</span>'
      +'<div class="card">'
      +row('Project',pSel('ewa_project'))
      +row('GC / Prime',inp('ewa_gc','General contractor'))
      +'</div>'
      +'<div class="two-col">'
      +'<div class="card">'+row('EWA #',inp('ewa_num','e.g. EWA-001'))+'</div>'
      +'<div class="card">'+row('Date',inp('ewa_date','','date'))+'</div>'
      +'</div>'
      +'<div class="card">'
      +row('Submitted By',inp('ewa_by','Your name / PNWD rep'))
      +row('Directed By',inp('ewa_directed','Name & title of person who authorized work'))
      +'</div>'
      +'<span class="sec-label">Work Description</span>'
      +'<div class="card">'
      +row('Scope',ta('ewa_desc','Describe the extra work in detail — what, where, how...',5))
      +row('Reason / Cause',inp('ewa_reason','Why was this extra work required?'))
      +'</div>'
      +'<span class="sec-label">Labor</span>'
      +'<div class="two-col">'
      +'<div class="card">'+row('Hours',inp('ewa_lhrs','e.g. 4.5'))+'</div>'
      +'<div class="card">'+row('Rate / hr',inp('ewa_lrate','e.g. $85.00'))+'</div>'
      +'</div>'
      +'<div class="card">'+row('Labor Total',inp('ewa_ltotal','e.g. $382.50'))+'</div>'
      +'<span class="sec-label">Materials</span>'
      +'<div class="card">'
      +row('Detail',ta('ewa_mats','List materials with quantities and unit costs...',4))
      +row('Materials Total',inp('ewa_mtotal','e.g. $125.00'))
      +'</div>'
      +'<span class="sec-label">Totals</span>'
      +'<div class="card">'
      +row('Subtotal',inp('ewa_sub','Labor + Materials'))
      +row('Markup %',inp('ewa_markup','e.g. 15'))
      +row('Grand Total',inp('ewa_total','Final billed amount'))
      +'</div>'
      +'<span class="sec-label">Authorization</span>'
      +'<div class="card">'
      +row('GC Rep Name',inp('ewa_gcrep','Authorized GC representative'))
      +row('Notes',ta('ewa_gcnotes','Additional notes, conditions, or disclaimers...',3))
      +'</div>';
  }
  else if(tab==='inc'){
    h += '<span class="sec-label">Incident Details</span>'
      +'<div class="card">'
      +row('Project',pSel('inc_project'))
      +row('Incident Type',mkSel('inc_type',INC_TYPES))
      +'</div>'
      +'<div class="two-col">'
      +'<div class="card">'+row('Date',inp('inc_date','','date'))+'</div>'
      +'<div class="card">'+row('Time',inp('inc_time','','time'))+'</div>'
      +'</div>'
      +'<div class="card">'+row('Location on Site',inp('inc_loc','Exact location on site'))+'</div>'
      +'<span class="sec-label">Person(s) Involved</span>'
      +'<div class="card">'
      +row('Full Name',inp('inc_name','Full name of person(s) involved'))
      +row('Role / Company',inp('inc_role','e.g. PNWD Field, Sub name'))
      +row('Phone',inp('inc_phone','Contact phone number'))
      +'</div>'
      +'<span class="sec-label">What Happened</span>'
      +'<div class="card">'
      +row('Description',ta('inc_desc','Describe exactly what happened, step by step...',6))
      +row('Injury / Damage',ta('inc_injury','Describe any injury, body part affected, or property damage...',3))
      +row('Witnesses',ta('inc_witness','Names and phone numbers of any witnesses...',2))
      +'</div>'
      +'<span class="sec-label">Root Cause & Prevention</span>'
      +'<div class="card">'
      +row('Root Cause',mkSel('inc_root',ROOT_CAUSES))
      +row('Contributing Factors',ta('inc_contrib','What conditions or behaviors contributed?',3))
      +row('Corrective Actions',ta('inc_fix','What steps will be taken to prevent recurrence?',4))
      +'</div>'
      +'<span class="sec-label">Medical Response</span>'
      +'<div class="card">'
      +row('First Aid Given',mkSel('inc_med',MEDICAL))
      +row('Medical Notes',ta('inc_mednotes','Treatment details, hospital name, attending physician...',3))
      +'</div>'
      +'<span class="sec-label">Report Info</span>'
      +'<div class="card">'
      +row('Reported By',inp('inc_repby','Your name'))
      +row('Report Date',inp('inc_repdate','','date'))
      +row('Foreman Notified',inp('inc_foreman','Foreman name and time notified'))
      +'</div>';
  }
  else if(tab==='equip'){
    h += '<span class="sec-label">Log Info</span>'
      +'<div class="card">'
      +row('Project',pSel('eq_project'))
      +row('Log Type',mkSel('eq_type',LOG_TYPES))
      +'</div>'
      +'<div class="two-col">'
      +'<div class="card">'+row('Date',inp('eq_date','','date'))+'</div>'
      +'<div class="card">'+row('Logged By',inp('eq_by','Your name'))+'</div>'
      +'</div>'
      +'<span class="sec-label">Items</span>'
      +'<div class="card"><div class="list-wrap" id="itemList">'+renderItems()+'</div></div>'
      +'<span class="sec-label">Condition & Notes</span>'
      +'<div class="card">'
      +row('Condition Notes',ta('eq_notes','Note any damage, defects, missing accessories, or abnormal wear...',4))
      +row('Damaged By',inp('eq_damaged','Name, if damage is attributable to a specific person'))
      +'</div>'
      +'<span class="sec-label">Sign-Off</span>'
      +'<div class="card">'
      +row('Received By',inp('eq_recv','Employee receiving equipment (print name)'))
      +row('Returned By',inp('eq_ret','Employee returning equipment (print name — check-in only)'))
      +'</div>';
  }

  document.getElementById('formBody').innerHTML = h;

  var hints = {
    tb:'Toolbox Talk — fill all fields, then click Generate PDF.',
    ewa:'EWA — complete all cost fields before generating.',
    inc:'Incident Report — be specific and thorough. All fields matter.',
    equip:'Tool Log — list every item checked out or in.'
  };
  var hint = document.getElementById('bottomHint');
  if(hint) hint.textContent = hints[tab] || '';
}

function generatePDF(){
  var w = window.open('','_blank','width=900,height=1050');
  if(!w){showStatus('Please allow popups for this page, then try again.','err');return;}
  w.document.write(buildDoc());
  w.document.close();
  setTimeout(function(){w.print();}, 600);
}

function dCell(lbl,val,full){
  var style = full ? 'grid-column:1/-1' : '';
  var display = (val && val.trim()) ? val.replace(/\n/g,'<br>') : '&nbsp;';
  return '<div class="dc" style="'+style+'"><div class="dl">'+lbl+'</div><div class="dv">'+display+'</div></div>';
}
function secH(t){return '<div class="sh">'+t+'</div>';}
function dGrid(cells,cols){return '<div class="dg" style="grid-template-columns:repeat('+(cols||2)+',1fr)">'+cells+'</div>';}

function buildDoc(){
  var titles = {tb:'Toolbox Talk / Safety Meeting',ewa:'Extra Work Authorization (EWA)',inc:'Incident / Near-Miss Report',equip:'Tool & Equipment Log'};
  var title = titles[tab];
  var body = '';

  if(tab==='tb'){
    body += secH('Project & Meeting Info');
    body += dGrid(dCell('Project',v('tb_project'))+dCell('Meeting #',v('tb_num'))+dCell('Date',fmtD(v('tb_date')))+dCell('Location',v('tb_loc'))+dCell('GC / Prime',v('tb_gc'))+dCell('Address',v('tb_addr'))+dCell('Chair',v('tb_chair'))+dCell('Notes By',v('tb_notedby'))+dCell('Start Time',fmtT(v('tb_start')))+dCell('Finish Time',fmtT(v('tb_finish'))));
    body += secH('Agenda / Topics Discussed');
    body += dGrid(dCell('',v('tb_topics'),true),1);
    body += secH('Key Points & Comments');
    body += dGrid(dCell('',v('tb_comments'),true),1);
    body += secH('Corrective Actions / Follow-Up Items');
    body += dGrid(dCell('',v('tb_actions'),true),1);
    var filled = attendees.filter(function(a){return a.n;});
    var total = Math.max(filled.length+4,12);
    body += secH('Attendees & Signatures');
    body += '<table class="att"><thead><tr><th style="width:28px">#</th><th>Printed Name</th><th>Company / Role</th><th style="min-width:140px">Signature</th></tr></thead><tbody>';
    for(var i=0;i<total;i++){var a=attendees[i]||{n:'',r:''};body+='<tr><td>'+(i+1)+'</td><td>'+escH(a.n)+'</td><td>'+escH(a.r)+'</td><td></td></tr>';}
    body += '</tbody></table>';
    body += '<div class="sig-row"><div class="sig"><div class="sig-line">Foreman / Chair — Printed Name</div></div><div class="sig"><div class="sig-line">Foreman / Chair — Signature</div></div><div class="sig"><div class="sig-line">Date</div></div></div>';
  }
  else if(tab==='ewa'){
    body += secH('EWA Info');
    body += dGrid(dCell('Project',v('ewa_project'))+dCell('EWA #',v('ewa_num'))+dCell('Date',fmtD(v('ewa_date')))+dCell('GC / Prime',v('ewa_gc'))+dCell('Submitted By',v('ewa_by'))+dCell('Directed By',v('ewa_directed')));
    body += secH('Work Description');
    body += dGrid(dCell('Scope of Extra Work',v('ewa_desc'),true)+dCell('Reason / Cause',v('ewa_reason'),true),1);
    body += secH('Labor');
    body += dGrid(dCell('Hours',v('ewa_lhrs'))+dCell('Rate / hr',v('ewa_lrate'))+dCell('Labor Total',v('ewa_ltotal'))+'<div class="dc"></div>');
    body += secH('Materials');
    body += dGrid(dCell('Materials Detail',v('ewa_mats'),true)+dCell('Materials Total',v('ewa_mtotal'),true),1);
    body += secH('Totals');
    body += dGrid(dCell('Subtotal',v('ewa_sub'))+dCell('Markup %',v('ewa_markup'))+dCell('Grand Total','<strong>'+v('ewa_total')+'</strong>')+'<div class="dc"></div>');
    body += secH('Authorization & Notes');
    body += dGrid(dCell('GC Representative',v('ewa_gcrep'),true)+dCell('Notes / Conditions',v('ewa_gcnotes'),true),1);
    body += '<div class="sig-row"><div class="sig"><div class="sig-line">Submitted By — PNWD (Print)</div></div><div class="sig"><div class="sig-line">Submitted By — Signature</div></div></div>';
    body += '<div class="sig-row" style="margin-top:14px"><div class="sig"><div class="sig-line">Authorized By — GC Rep (Print)</div></div><div class="sig"><div class="sig-line">Authorized By — GC Signature</div></div><div class="sig"><div class="sig-line">Date Authorized</div></div></div>';
  }
  else if(tab==='inc'){
    body += secH('Incident Details');
    body += dGrid(dCell('Project',v('inc_project'))+dCell('Incident Type','<strong>'+v('inc_type')+'</strong>')+dCell('Date',fmtD(v('inc_date')))+dCell('Time',fmtT(v('inc_time')))+dCell('Location on Site',v('inc_loc'),true));
    body += secH('Person(s) Involved');
    body += dGrid(dCell('Full Name',v('inc_name'))+dCell('Role / Company',v('inc_role'))+dCell('Phone',v('inc_phone'))+'<div class="dc"></div>');
    body += secH('What Happened');
    body += dGrid(dCell('Description',v('inc_desc'),true)+dCell('Injury / Damage',v('inc_injury'),true)+dCell('Witnesses',v('inc_witness'),true),1);
    body += secH('Root Cause & Corrective Actions');
    body += dGrid(dCell('Root Cause',v('inc_root'))+dCell('Contributing Factors',v('inc_contrib'))+dCell('Corrective Actions',v('inc_fix'),true));
    body += secH('Medical Response');
    body += dGrid(dCell('First Aid Given',v('inc_med'))+dCell('Medical Notes',v('inc_mednotes')));
    body += secH('Report Info');
    body += dGrid(dCell('Reported By',v('inc_repby'))+dCell('Report Date',fmtD(v('inc_repdate')))+dCell('Foreman Notified',v('inc_foreman'))+'<div class="dc"></div>');
    body += '<div class="sig-row"><div class="sig"><div class="sig-line">Reported By — Signature</div></div><div class="sig"><div class="sig-line">Foreman / Superintendent — Signature</div></div><div class="sig"><div class="sig-line">Date</div></div></div>';
    body += '<p style="margin-top:12px;font-size:9px;color:#888;border-top:1px solid #ddd;padding-top:8px">Submit to Skyllar Cobb (accounting@pnwdrywall.com) within 24 hours. Retain original in project file.</p>';
  }
  else if(tab==='equip'){
    body += secH('Log Info');
    body += dGrid(dCell('Project',v('eq_project'))+dCell('Log Type','<strong>'+v('eq_type')+'</strong>')+dCell('Date',fmtD(v('eq_date')))+dCell('Logged By',v('eq_by')));
    var filledItems = items.filter(function(it){return it.d;});
    var totalItems = Math.max(filledItems.length+4,10);
    body += secH('Items');
    body += '<table class="att"><thead><tr><th style="width:28px">#</th><th>Item / Tool Name</th><th style="width:60px">Qty</th><th style="width:110px">Serial / Asset ID</th><th>Condition</th></tr></thead><tbody>';
    for(var j=0;j<totalItems;j++){var it=items[j]||{d:'',q:'',s:''};body+='<tr><td>'+(j+1)+'</td><td>'+escH(it.d)+'</td><td>'+escH(it.q)+'</td><td>'+escH(it.s)+'</td><td></td></tr>';}
    body += '</tbody></table>';
    body += secH('Condition & Notes');
    body += dGrid(dCell('Condition Notes',v('eq_notes'),true)+dCell('Damaged By (if applicable)',v('eq_damaged'),true),1);
    body += '<div class="sig-row"><div class="sig"><div class="sig-line">Received By — Print Name</div></div><div class="sig"><div class="sig-line">Received By — Signature</div></div><div class="sig"><div class="sig-line">Date</div></div></div>';
    body += '<div class="sig-row" style="margin-top:14px"><div class="sig"><div class="sig-line">Returned By — Print Name</div></div><div class="sig"><div class="sig-line">Returned By — Signature</div></div><div class="sig"><div class="sig-line">Date Returned</div></div></div>';
  }

  var pdfCSS = '*{box-sizing:border-box;margin:0;padding:0}'
    +'body{font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#111;padding:18px 22px;background:#fff}'
    +'.hdr{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px;border-bottom:2px solid #1F3864;padding-bottom:10px}'
    +'.hdr-left h1{font-size:14px;font-weight:700;color:#1F3864}'
    +'.hdr-left p{font-size:9px;color:#666;margin-top:2px}'
    +'.doc-title{text-align:center;background:#1F3864;color:#fff;padding:7px 12px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;margin-bottom:10px}'
    +'.sh{background:#1F3864;color:#fff;font-size:9.5px;font-weight:700;padding:5px 9px;letter-spacing:.05em;text-transform:uppercase;margin-top:8px;margin-bottom:0}'
    +'.dg{display:grid;border:0.5px solid #ccc;margin-bottom:0}'
    +'.dc{padding:5px 8px;border-right:0.5px solid #ccc;border-bottom:0.5px solid #ccc;min-height:26px}'
    +'.dl{font-size:8px;font-weight:700;color:#666;margin-bottom:1px;text-transform:uppercase;letter-spacing:.04em}'
    +'.dv{font-size:11px;color:#111;line-height:1.4;min-height:14px}'
    +'.att{width:100%;border-collapse:collapse;font-size:10px;margin-bottom:0}'
    +'.att th{background:#e8edf4;padding:5px 7px;text-align:left;font-weight:700;border:0.5px solid #bbb;font-size:9px;text-transform:uppercase;letter-spacing:.03em}'
    +'.att td{padding:7px 7px;border:0.5px solid #ccc;min-height:22px}'
    +'.att tr:nth-child(even) td{background:#f9fafb}'
    +'.sig-row{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:16px}'
    +'.sig{padding-top:24px}'
    +'.sig-line{border-top:1px solid #333;padding-top:4px;font-size:8.5px;color:#555;font-weight:600}'
    +'@media print{body{padding:10px 14px}@page{margin:.45in;size:letter}}';

  return '<!DOCTYPE html><html><head><meta charset="UTF-8">'
    +'<title>PNWD \u2014 '+title+'</title>'
    +'<style>'+pdfCSS+'</style>'
    +'</head><body>'
    +'<div class="hdr"><div class="hdr-left">'
    +'<h1>PACIFIC NORTHWEST DRYWALL &amp; ACOUSTICS</h1>'
    +'<p>2340 SE Gladstone St, Portland OR 97202 &nbsp;|&nbsp; (971) 312-7578 &nbsp;|&nbsp; CCB# 194393 &nbsp;|&nbsp; WA PACIFND831K3</p>'
    +'</div><div style="font-size:9px;color:#888;text-align:right">Generated: '
    +new Date().toLocaleDateString('en-US',{month:'2-digit',day:'2-digit',year:'numeric'})
    +' '+new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})
    +'</div></div>'
    +'<div class="doc-title">'+title+'</div>'
    +body
    +'</body></html>';
}

function showStatus(msg,type){
  var s = document.getElementById('statusMsg');
  if(s){s.textContent=msg;s.className='status-msg show-'+type;}
}

document.addEventListener('DOMContentLoaded', function(){
  render();
});
