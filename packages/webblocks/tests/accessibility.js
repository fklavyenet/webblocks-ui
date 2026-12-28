/* Dependency-free source/dist browser acceptance for shared accessibility fixes. */
window.addEventListener('load', async function () {
  'use strict';
  var checks=0, failures=[], sandbox=document.getElementById('sandbox'), outside=document.getElementById('outside');
  function check(name,condition) { checks++;if(!condition) failures.push(bundle+': '+name); }
  function settle() { return new Promise(function(resolve){requestAnimationFrame(function(){requestAnimationFrame(resolve);});}); }
  function wait(ms) { return new Promise(function(resolve){setTimeout(resolve,ms);}); }
  function key(node,name,shift) { var event=new KeyboardEvent('keydown',{key:name,shiftKey:!!shift,bubbles:true,cancelable:true});node.dispatchEvent(event);return event; }
  function mouse(node,name,related) { node.dispatchEvent(new MouseEvent(name,{bubbles:true,relatedTarget:related||null})); }
  function tabs(prefix,legacy) {
    var root=document.createElement('div');root.className='wb-tabs';
    root.innerHTML='<div class="'+(legacy?'wb-tab-list':'wb-tabs-nav')+'" aria-label="Sections">'+[0,1,2].map(function(i){return '<button type="button" class="'+(legacy?'wb-tab-item':'wb-tabs-btn')+(i===1?' is-active':'')+'" data-wb-tab="'+prefix+i+'"'+(i===2?' disabled':'')+'>Section '+i+'</button>';}).join('')+'</div>'+[0,1,2].map(function(i){return '<div class="'+(legacy?'wb-tab-panel':'wb-tabs-panel')+(i===1?' is-active':'')+'" id="'+prefix+i+'">Panel '+i+'</div>';}).join('')+'<input type="hidden" data-current><input type="hidden" data-mirror>';
    root.setAttribute('data-wb-tabs-field','[data-mirror]');sandbox.append(root);return root;
  }
  try {
    for (var legacy of [false,true]) {
      var root=tabs('tabs-'+legacy+'-',legacy), events=0;
      root.addEventListener('wb:tabs:change',function(){events++;});
      await settle();
      var buttons=Array.from(root.querySelectorAll('[data-wb-tab]')), panels=Array.from(root.querySelectorAll('.wb-tabs-panel,.wb-tab-panel'));
      check('initial tab roles',buttons.every(function(b){return b.getAttribute('role')==='tab';}));
      check('initial panel roles and labels',panels.every(function(p,i){return p.getAttribute('role')==='tabpanel' && p.getAttribute('aria-labelledby')===buttons[i].id;}));
      check('each control owns its actual panel',buttons.every(function(b,i){return b.getAttribute('aria-controls')===panels[i].id;}));
      check('host selected tab retained and inactive controls not tabbable',buttons[1].getAttribute('aria-selected')==='true' && buttons[0].tabIndex===-1 && buttons[2].tabIndex===-1 && !panels[1].hidden && panels[0].hidden);
      check('initialization emits no change event',events===0);
      buttons[1].focus();key(buttons[1],'ArrowRight');
      check('disabled tabs skipped',document.activeElement===buttons[0] && buttons[0].getAttribute('aria-selected')==='true');
      check('hidden form field synchronized',root.querySelector('[data-mirror]').value===panels[0].id);
      var originalId=buttons[0].id;panels[0].setAttribute('aria-labelledby','authored-label');WBTabs.init(root);
      check('repeated init preserves authored IDs and labels',buttons[0].id===originalId && panels[0].getAttribute('aria-labelledby')==='authored-label');
      var nested=tabs('nested-'+legacy+'-',false);panels[0].append(nested);WBTabs.init(nested);
      var nestedSelected=nested.querySelector('.is-active[data-wb-tab]');WBTabs.activate(root,panels[1].id);
      check('outer activation preserves nested selection',nestedSelected.classList.contains('is-active') && nestedSelected.getAttribute('aria-selected')==='true');
      root.remove();
    }
    for (var native of [false,true]) {
      var modal=document.createElement(native?'dialog':'div');modal.className='wb-modal';modal.setAttribute('aria-label','Editor test');
      if(!native){modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');}
      modal.innerHTML='<div class="wb-modal-dialog"><div class="wb-modal-body"><button>First</button><div contenteditable="true" role="textbox" aria-label="Text">Synthetic text<div contenteditable="true">Nested editor</div></div><div contenteditable="true" tabindex="-1">Explicitly excluded</div><button>Last</button></div></div>';
      sandbox.append(modal);outside.focus();WBModal.open(modal,outside);await settle();
      var editor=modal.querySelector('[contenteditable]');editor.focus();
      check('Tab from implicit editor follows native next control',!key(editor,'Tab').defaultPrevented);
      editor.focus();check('Shift+Tab from implicit editor follows native previous control',!key(editor,'Tab',true).defaultPrevented);
      WBModal.close(modal);await settle();check('closing editing modal returns focus',document.activeElement===outside);modal.remove();
    }
    var help=document.createElement('p');help.id='authored-help';help.textContent='Existing help';sandbox.append(help);
    var trigger=document.createElement('button');trigger.textContent='Action';trigger.setAttribute('data-wb-tooltip','Supplemental help');trigger.setAttribute('aria-describedby',help.id);sandbox.append(trigger);
    trigger.focus();await settle();var tip=document.querySelector('[role="tooltip"]');
    check('tooltip is associated without erasing existing help',(trigger.getAttribute('aria-describedby')||'').split(' ').includes(tip.id) && trigger.getAttribute('aria-describedby').includes(help.id));
    key(trigger,'Escape');await settle();check('Escape dismisses tooltip without moving focus',tip.hidden && document.activeElement===trigger);
    mouse(trigger,'mouseover');await settle();check('dismissed tooltip stays suppressed while focused',tip.hidden);
    outside.focus();mouse(trigger,'mouseout');await wait(220);mouse(trigger,'mouseover');await settle();
    check('new hover after complete departure can reopen tooltip',!tip.hidden);
    mouse(trigger,'mouseout',tip);mouse(tip,'mouseover',trigger);await wait(220);check('tooltip is hoverable across anchor gap',!tip.hidden && getComputedStyle(tip).pointerEvents!=='none');
    mouse(tip,'mouseout',outside);await wait(220);check('leaving tooltip closes it and restores existing descriptions',tip.hidden && trigger.getAttribute('aria-describedby')===help.id);
    var parent=document.createElement('div');parent.className='wb-modal';parent.setAttribute('role','dialog');parent.setAttribute('aria-modal','true');parent.setAttribute('aria-label','Tooltip owner');parent.innerHTML='<div class="wb-modal-dialog"><div class="wb-modal-body"><button data-wb-tooltip="Inside help">Inside</button></div></div>';sandbox.append(parent);WBModal.open(parent,outside);await settle();
    var inside=parent.querySelector('button');inside.focus();await settle();key(inside,'Escape');await settle();check('first Escape dismisses tooltip, retains parent modal',tip.hidden && parent.classList.contains('is-open'));key(inside,'Escape');await settle();check('second Escape closes parent modal',!parent.classList.contains('is-open'));parent.remove();
    var slider=document.createElement('div');slider.className='wb-slider';slider.setAttribute('data-wb-slider-label','Diapositive {index} sur {count}');slider.innerHTML='<div class="wb-slider-viewport"><div class="wb-slider-track"><article class="wb-slide">One</article><article class="wb-slide">Two</article></div></div><div class="wb-slider-dots"></div>';sandbox.append(slider);WBSlider.init(slider);
    check('generated slide labels use localized host template',slider.querySelector('[data-wb-slider-dot]').getAttribute('aria-label')==='Diapositive 1 sur 2');WBSlider.destroy(slider);slider.remove();
    var routeNav=document.createElement('nav');routeNav.className='wb-tabs';routeNav.innerHTML='<div class="wb-tabs-nav"><a class="wb-tabs-btn" href="#route" aria-current="page">Route</a></div>';sandbox.append(routeNav);WBTabs.init(routeNav);check('route navigation does not become a tablist',!routeNav.querySelector('[role="tablist"], [role="tab"]'));routeNav.remove();
    var canvas=document.createElement('canvas');canvas.width=canvas.height=1;var context=canvas.getContext('2d',{willReadFrequently:true});
    function rgba(color){context.clearRect(0,0,1,1);context.fillStyle=color;context.fillRect(0,0,1,1);return Array.from(context.getImageData(0,0,1,1).data);}
    function luminance(rgb){var v=rgb.slice(0,3).map(function(x){x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4);});return .2126*v[0]+.7152*v[1]+.0722*v[2];}
    function contrast(a,b){a=luminance(rgba(a));b=luminance(rgba(b));return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);}
    var field=document.createElement('input');field.className='wb-input';field.setAttribute('aria-label','Sample field');sandbox.append(field);
    for(var mode of ['light','dark']) for(var preset of ['modern','minimal','corporate','playful','editorial']){
      document.documentElement.dataset.mode=mode;document.documentElement.dataset.preset=preset;
      for(var surface of ['--wb-surface','--wb-surface-2','--wb-surface-3']){
        var probe=document.createElement('div');probe.style.background='var('+surface+')';sandbox.append(probe);
        var style=getComputedStyle(field);check('field boundary '+mode+'/'+preset+'/'+surface,contrast(style.borderTopColor,getComputedStyle(probe).backgroundColor)>=3);probe.remove();
      }
      field.readOnly=true;check('readonly retains boundary '+mode+'/'+preset,contrast(getComputedStyle(field).borderTopColor,getComputedStyle(field).backgroundColor)>=3);field.readOnly=false;
    }
    for (var mode of ['light','dark']) for (var accent of ['ocean','forest','sunset','rose','royal','mint','slate-fire','amber']) {
      document.documentElement.dataset.mode=mode;document.documentElement.dataset.accent=accent;
      for (var className of ['wb-input','wb-select','wb-textarea','wb-file','wb-color','wb-search-bar-input','wb-filter-select']) {
        var control=document.createElement(className==='wb-select'||className==='wb-filter-select'?'select':className==='wb-textarea'?'textarea':'input');control.className=className;
        if(className==='wb-file') control.type='file';if(className==='wb-color') control.type='color';sandbox.append(control);
        var style=getComputedStyle(control);check('field type '+mode+'/'+accent+'/'+className,contrast(style.borderTopColor,style.backgroundColor)>=3);
        control.focus();style=getComputedStyle(control);check('focused field '+mode+'/'+accent+'/'+className,contrast(style.borderTopColor,style.backgroundColor)>=3);
        control.remove();
      }
    }
    for (var mode of ['light','dark']) for (var preset of ['modern','minimal','corporate','playful','editorial']) {
      document.documentElement.dataset.mode=mode;document.documentElement.dataset.preset=preset;
      for (var className of ['wb-input','wb-select','wb-textarea','wb-file','wb-color']) {
        var control=document.createElement(className==='wb-select'?'select':className==='wb-textarea'?'textarea':'input');control.className=className+' '+className+'-error';control.setAttribute('aria-invalid','true');
        if(className==='wb-file')control.type='file';if(className==='wb-color')control.type='color';sandbox.append(control);
        for(var state of ['rest','focus']) {
          if(state==='focus')control.focus();
          for(var surface of ['--wb-surface','--wb-surface-2','--wb-surface-3']) {
            var probe=document.createElement('div');probe.style.background='var('+surface+')';sandbox.append(probe);
            check('error boundary '+mode+'/'+preset+'/'+className+'/'+state+'/'+surface,contrast(getComputedStyle(control).borderTopColor,getComputedStyle(probe).backgroundColor)>=3);probe.remove();
          }
        }
        control.remove();
      }
    }
    document.documentElement.removeAttribute('data-accent');
    field.remove();document.documentElement.dataset.mode='light';document.documentElement.removeAttribute('data-preset');
  } catch(error) { check('unexpected error: '+error.message,false); }
  document.getElementById('summary').textContent=(failures.length?'FAIL':'PASS')+': '+checks+' checks; '+failures.length+' failures.';
  var list=document.createElement('ol');list.id='failures';failures.forEach(function(name){var li=document.createElement('li');li.textContent=name;list.append(li);});document.body.append(list);
  window.parent.postMessage({type:'wb-accessibility-result',checks:checks,failures:failures},location.origin);
});
