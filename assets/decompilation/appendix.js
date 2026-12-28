(() => {
  'use strict';
  const d = {
  "trace": {
    "a": 313610,
    "b": 829889,
    "correct_sum": 1143499,
    "program_answer": 1143509,
    "steps": [
      {
        "N": 0.0,
        "O": 0.0,
        "s": 0.0,
        "aP": 0.0,
        "ak": 0.0,
        "Q": 6.0,
        "output_digit": 1
      },
      {
        "N": 3.0,
        "O": 8.0,
        "s": 11.0,
        "aP": -7.656299591064453,
        "ak": 0.0,
        "Q": 5.0,
        "output_digit": 1
      },
      {
        "N": 1.0,
        "O": 2.0,
        "s": 3.0,
        "aP": 14.146854400634766,
        "ak": 1.0,
        "Q": 4.0,
        "output_digit": 4
      },
      {
        "N": 3.0,
        "O": 9.0,
        "s": 12.0,
        "aP": 10.665485382080078,
        "ak": 1.0,
        "Q": 3.0,
        "output_digit": 3
      },
      {
        "N": 6.0,
        "O": 8.0,
        "s": 14.0,
        "aP": 5.937320709228516,
        "ak": 1.0,
        "Q": 2.0,
        "output_digit": 5
      },
      {
        "N": 1.0,
        "O": 8.0,
        "s": 9.0,
        "aP": -2.099201202392578,
        "ak": 0.0,
        "Q": 1.0,
        "output_digit": 0
      },
      {
        "N": 0.0,
        "O": 9.0,
        "s": 9.0,
        "aP": 0.0,
        "ak": 0.0,
        "Q": 0.0,
        "output_digit": 9
      }
    ],
    "patched": [
      {
        "N": 0.0,
        "O": 0.0,
        "s": 0.0,
        "aP": 0.0,
        "ak": 0.0,
        "Q": 6.0,
        "k": 0.0,
        "output_digit": 1
      },
      {
        "N": 3.0,
        "O": 8.0,
        "s": 11.0,
        "aP": -7.656299591064453,
        "ak": 0.0,
        "Q": 5.0,
        "k": 1.0,
        "output_digit": 1
      },
      {
        "N": 1.0,
        "O": 2.0,
        "s": 3.0,
        "aP": 14.146854400634766,
        "ak": 1.0,
        "Q": 4.0,
        "k": 0.0,
        "output_digit": 4
      },
      {
        "N": 3.0,
        "O": 9.0,
        "s": 12.0,
        "aP": 10.665485382080078,
        "ak": 1.0,
        "Q": 3.0,
        "k": 1.0,
        "output_digit": 3
      },
      {
        "N": 6.0,
        "O": 8.0,
        "s": 14.0,
        "aP": 5.937320709228516,
        "ak": 0.0,
        "Q": 2.0,
        "k": 1.0,
        "output_digit": 4
      },
      {
        "N": 1.0,
        "O": 8.0,
        "s": 9.0,
        "aP": -1.8383216857910156,
        "ak": 0.0,
        "Q": 1.0,
        "k": 0.0,
        "output_digit": 9
      },
      {
        "N": 0.0,
        "O": 9.0,
        "s": 9.0,
        "aP": 0.0,
        "ak": 0.0,
        "Q": 0.0,
        "k": 0.0,
        "output_digit": 9
      }
    ]
  },
  "errors": [
    [
      50,
      201,
      206,
      243
    ],
    [
      42,
      181,
      178,
      242
    ]
  ],
  "effects": [
    2,
    15,
    24,
    43
  ],
  "size": [
    [
      442.063,
      95.6
    ],
    [
      7.102,
      94.53
    ]
  ],
  "policies": [
    [
      [
        4096,
        143,
        120
      ],
      [
        390,
        57,
        25
      ],
      [
        390,
        150,
        2
      ],
      [
        1175,
        98,
        32
      ],
      [
        1171,
        247,
        8
      ]
    ],
    [
      [
        2048,
        68,
        60
      ],
      [
        188,
        21,
        11
      ],
      [
        188,
        62,
        2
      ],
      [
        586,
        43,
        16
      ],
      [
        583,
        115,
        7
      ]
    ],
    [
      [
        2048,
        75,
        60
      ],
      [
        202,
        36,
        14
      ],
      [
        202,
        88,
        0
      ],
      [
        589,
        55,
        16
      ],
      [
        588,
        132,
        1
      ]
    ]
  ],
  "menu": [
    [
      436980,
      436980
    ],
    [
      436980,
      null
    ],
    [
      436980,
      null
    ],
    [
      436980,
      null
    ],
    [
      436980,
      null
    ],
    [
      436980,
      null
    ],
    [
      436980,
      436980
    ],
    [
      436980,
      436980
    ],
    [
      436980,
      436980
    ],
    [
      436880,
      436880
    ],
    [
      436880,
      436880
    ],
    [
      436980,
      null
    ],
    [
      436980,
      null
    ]
  ],
  "when": [
    [
      785,
      43,
      55
    ],
    [
      165,
      29,
      15
    ],
    [
      125,
      33,
      4
    ]
  ],
  "rules": [
    [
      "SUM",
      [
        1.0,
        1.0,
        1.5
      ],
      81.25,
      80.98,
      85.34
    ],
    [
      "FIRST",
      [
        0.0,
        2.0,
        0.5
      ],
      99.41,
      99.45,
      100.0
    ],
    [
      "FIRST",
      [
        0.0,
        1.0,
        1.0
      ],
      77.67,
      78.23,
      100.0
    ]
  ],
  "matrix": [
    [
      1.0608,
      -0.1764,
      -0.13
    ],
    [
      0.2809,
      1.0332,
      0.1948
    ],
    [
      0.0944,
      0.1093,
      0.7652
    ]
  ],
  "budget": [
    3.77,
    10.85,
    80.4,
    86.68,
    87.12,
    87.8
  ],
  "dual": [
    77.22,
    83.54,
    83.64,
    84.01
  ]
};
  const fmt = n => n.toLocaleString('en-US');
  const pct = n => n.toFixed(2) + '%';
  const sign = n => (n>0 ? '+' : '') + fmt(n);
  const note = s => `<div class="note">${s}</div>`;
  const eq = s => `<div class="eq">${s}</div>`;
  const tip = s => `<div class="tip">${s}</div>`;
  const panel = (label,value,style='') => `<div class="panel ${style}"><div class="label">${label}</div><div class="big">${value}</div></div>`;
  const two = (x,y) => `<div class="grid2">${x}${y}</div>`;
  const three = (x,y,z) => `<div class="grid3">${x}${y}${z}</div>`;
  const digits = (v,style=()=>'') => `<div class="digits" role="img" aria-label="${v}">${[...String(v)].map((c,i)=>
    `<span class="digit ${style(i)}" style="--i:${i}">${c}</span>`).join('')}</div>`;
  const line = (label,v) => `<div class="steps"><b>${label}</b>${v}</div>`;
  const tiles = (letters,at=-1,done=-1) => `<div class="tokens">${letters.map((c,i)=>
    `<span class="slot ${i===at?'mark':i===done?'done':''}">${c}</span>`).join('')}</div>`;
  function bars(yLabel,xLabel,labels,values,active,top=100,format=pct) {
    if(!xLabel || !yLabel || values.some(v=>v<0 || v>top)) throw Error('Check bar axes');
    const scale=Array.from({length:5},(_,i)=>`<span style="left:${25*i}%">${fmt(i*top/4)}</span>`).join('');
    return `<div class="bar-chart" role="group" aria-label="${xLabel} by ${yLabel.toLowerCase()}">
      <div class="axes"><span class="axis-y">${yLabel}</span><span class="axis-x">${xLabel}</span></div>`+
      labels.map((name,i)=>`<div class="bar"><div>${name}</div><div class="track"><i class="${active===i?'blue':''}" style="width:${values[i]/top*100}%"></i></div><div class="num ${active===i?'blue':''}">${format(values[i])}</div></div>`).join('')+
      `<div class="scale" aria-hidden="true"><div>${scale}</div></div></div>`;
  }
  function records(labels,rows,selected) {
    return `<table class="results"><thead><tr>${labels.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((row,i)=>`<tr class="${i===selected?'chosen':''}">${row.map(val=>`<td>${val}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  const wrap = (cls,v) => `<div class="${cls}">${v}</div>`;
  // Keep controls mounted on redraw so that keyboard focus and slider drags survive.
  function choice(el, labels, start, view) {
    el.innerHTML = wrap('tabs',labels.map((s,i)=>`<button type="button" data-choice="${i}">${s}</button>`).join(''))+
      '<div class="output" aria-live="polite"></div>';
    const btns=[...el.querySelectorAll('button')], output=el.lastElementChild;
    function render(i,animate) {
      btns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
      output.innerHTML=wrap(animate?'fresh':'',view(i));
    }
    btns.forEach((b,j)=>b.onclick=()=>render(j,true));
    render(start,false);
  }
  function reveal(el,labels,view) {
    el.innerHTML='<div aria-live="polite"></div><div class="tools"><span class="small">Recorded run · Gemma 2B</span><button type="button" class="primary"></button></div>';
    const button=el.querySelector('button');
    let revealed=false;
    function render() {
      el.firstChild.innerHTML=view(revealed);
      button.textContent=labels[Number(revealed)];
    }
    button.onclick=()=>{revealed=!revealed;render()};
    render();
  }
  const poolLabels=['Both sets','Set 1','Set 2'];
  const draws={
    predict(el){
      const t=d.trace, truth=String(t.correct_sum), pred=String(t.program_answer);
      const diff=i=>truth[i]!==pred[i]?'hot':'';
      el.innerHTML=wrap('board',eq('313,610 + 829,889')+
        line('Correct',digits(truth))+line('Program',digits(pred,diff))+
        line('Gemma',digits(pred,diff)))+
        note('The highlighted digits differ from the correct sum.');
    },
    hunt(el){
      choice(el,['Random','Classifier','Program carry scores'],2,i=>{
        const v=[d.errors[0][0],d.errors[0][1],d.errors[0][3]][i];
        const grid=Array.from({length:256},(_,j)=>`<i class="${j<v?'on':''}"></i>`).join('');
        return two(wrap('dots',grid),wrap('readout',wrap('metric blue',v+' / 256')+wrap('small','Gemma errors found')+note('Each square is one query. Blue marks an error and gray a correct answer. Square order has no meaning.')));
      });
    },
    fix(el){
      reveal(el,['Apply the recommended edit →','Restore original'],show=>{
        const [pred,actual]=d.menu[show?9:0];
        return eq('209,952 + 226,928')+two(panel('Program',fmt(pred),show?'green':'red'),panel('Gemma',fmt(actual),show?'green':'red'))+
          tip(show?'Layer 16 · Neuron 6850 × 0.25 · Both answers are now correct.':'Unedited · Both answers are 100 too high.');
      });
    },
    swap(el){
      choice(el,['Original','Donor','Swap the value'],2,i=>wrap('board',
        tiles(i===1?['A','7','B','5','A']:['A','2','B','5','A'],1)+
        wrap('center',panel('Value',i===0?'2':'7',i===2?'active':'')+'<span class="op">→</span>'+panel('Answer',i===0?'2':'7'))+
        note(i===2?'The input still pairs A with 2. The donor supplies 7.':'The model returns the number paired with A.')));
    },
    hidden(el){
      const samples=[['A','B'],['A','B','C','D'],['A','B','C','D','E']];
      choice(el,['2 symbols','4 symbols','5 symbols'],1,i=>{
        const seq=samples[i],j=Math.max(0,seq.length-3);
        return wrap('board',tiles(seq,j)+note(i===0?'Two positions back would be before the start, so use the first symbol.':'Count back two places from the last symbol.')+
          tip(`Read <b>${seq[j]}</b> → return <code>f(${seq[j]})</code> → <b>${'CABED'['ABCDE'.indexOf(seq[j])]}</b>`));
      });
    },
    program(el){
      const snippets=[el.querySelector('pre'),el.querySelector('template').content.querySelector('pre')];
      const views=snippets.map(pre=>{
        const block=pre.cloneNode(true),code=block.querySelector('code');
        code.innerHTML=code.innerHTML.replace(/#[^\n]*|\b(def|return)\b/g,word=>
          '<span class="'+(word[0]==='#'?'comment':'keyword')+'">'+word+'</span>');
        return block.outerHTML;
      });
      choice(el,['Pseudocode','Submitted code'],0,i=>views[i]);
    },
    induction(el){
      choice(el,['Ordinary inputs','All interventions','Answer changed'],2,i=>
        bars('Program','Agreement with the model (%)',['First program','Second program'],d.induction.map(r=>r[i]),1)+
        note(['Both programs achieved 100% agreement on 512 ordinary inputs.','We tested 19,456 interventions on the same 512 inputs.','6,622 interventions changed the model’s answer.'][i]));
    },
    size(el){
      const [a,b]=d.size;
      el.innerHTML=bars('Search','Total size (KiB)',['Earlier search','Revised search'],[a[0],b[0]],1,500,v=>v.toFixed(1)+' KiB')+
        tip(`Agreement after interventions went from ${pct(a[1])} to ${pct(b[1])}.`);
    },
    pools(el){
      choice(el,['Pool 1','Pool 2'],0,i=>bars('Selection method','Errors found in 256 sums',['Random','Classifier','Program answers alone','Program carry scores'],d.errors[i],3,256,fmt)+
        tip(`<b>${d.errors[i][3]-d.errors[i][2]} more errors</b> than using the same program’s final answers alone.`));
    },
    effects(el){
      el.innerHTML=bars('Selection method','Next-token changes in 64 tests',['Random','Response predictor','Gradient predictor','Program'],d.effects,3,64,n=>n+' / 64')+
        note('Each method ranks 8,192 interventions. The chart counts how many of its top 64 changed Gemma’s next token.');
    },
    when(el){
      choice(el,['All sums below 100','Units add to 8 or 9','Program predicts +10'],2,i=>{
        const [n,f,b]=d.when[i];
        return three(panel('Fixed',f,'green'),panel('Broken',b,'red'),panel('Net corrections',sign(f-b),'active'))+
          note(`${n} sums below 100 received the edit. ${278-f+b} errors remain across all 2,000 sums.`);
      });
    },
    menu(el){
      const options=(name,items)=>`<label>${name}<select>${items.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select></label>`;
      el.innerHTML=eq('209,952 + 226,928')+
        wrap('controls',options('Neuron',[5109,3862,6850])+options('Scale',['× 0.25','× 0.50','× 1.50','× 1.75','No intervention']))+
        '<div aria-live="polite"></div><div class="tools"><button type="button">Show recommendation</button><button type="button" class="primary">Show Gemma’s answer</button></div>';
      const [n,s]=el.querySelectorAll('select'),[reset,show]=el.querySelectorAll('button');
      let visible=false;
      function display(){
        const k=s.value==='4'?0:1+4*Number(n.value)+Number(s.value), [pred,real]=d.menu[k];
        n.disabled=k===0;
        show.disabled=real===null;
        show.textContent=real===null?'No measurement':visible?'Hide Gemma’s answer':'Show Gemma’s answer';
        el.querySelector('[aria-live]').innerHTML=two(panel('Program',fmt(pred),pred===436880?'green':'red'),
          panel('Gemma',real===null?'Unmeasured':visible?fmt(real):'?',visible&&real!==null?(real===436880?'green':'red'):''))+
          note((k===9?'Program’s choice. ':'')+'The correct answer is 436,880.');
      }
      n.onchange=s.onchange=()=>{visible=false;display()};
      reset.onclick=()=>{n.value='2';s.value='0';visible=false;display()};
      show.onclick=()=>{visible=!visible;display()};
      reset.onclick();
    },
    which(el){
      choice(el,poolLabels,0,i=>records(['Method','Sums','Errors fixed','New errors'],
        d.policies[i].slice(0,3).map((r,j)=>[['Fixed intervention on all sums','Fixed intervention on the same sums','Program chooses the intervention'][j],...r.map(fmt)]),2));
    },
    added(el){
      choice(el,poolLabels,0,i=>{
        const data=d.policies[i];
        const rows=[3,2,4].map((k,j)=>{const [,f,b]=data[k];return [['Random forest alone','Program alone','Random forest with simulations'][j],f,b,f-b]});
        return records(['Method','Errors fixed','New errors','Net gain'],rows,2)+
          tip(`<b>${rows[2][3]-rows[0][3]} additional net corrections</b> after adding the simulations.`);
      });
    },
    rules(el){
      choice(el,['Boost feed-forward','Remove head 0','Combine three edits'],2,i=>{
        const [rule,gains,pred,observed,rate]=d.rules[[0,2,1][i]];
        return three(...gains.map((g,j)=>panel(['Head 0','Head 1','Feed-forward'][j],'× '+g,g===1?'':'active')))+
          bars('Source','Mean probability of '+rule+' (%)',['Program prediction','Model measurement'],[pred,observed],1)+
          tip(`${rule} was the top choice on <b>${pct(rate)}</b> of the 9,715 inputs where the rules disagree.`);
      });
    },
    weights(el){
      choice(el,['Before transfer','After transfer'],1,i=>{
        const ids=[5109,3862,6850];
        const matrix='<span></span>'+ids.map(id=>'<b>'+id+'</b>').join('')+
          d.matrix.map((r,j)=>'<b>'+ids[j]+'</b>'+r.map((v,k)=>`<span class="${i&&j!==k?'blue':''}">${(i?v:Number(j===k)).toFixed(3)}</span>`).join('')).join('');
        return eq('685,500 + 410,643')+`<div class="gate-map"><div class="axis-x">Source neuron</div><div class="axis-y">Output neuron</div>
          <div class="mat">${matrix}</div></div>`+
          note(i?'Each row mixes the three original gate signals. Blue marks weights from other neurons. Coefficients rounded to three decimals.':'The identity matrix leaves the three rows untouched.')+
          tip(`Gemma wrote <b class="mono ${i?'green':'red'}">${i?'1,096,143':'1,106,143'}</b>.`);
      });
    },
    budget(el){
      el.innerHTML=bars('Head selection method','Successful redirection (%)',['Random','Fixed head numbers','Transferred head selector','Direct attribution + 6 tests','Head selector + 6 tests','All 48 tests'],d.budget,4)+
        note('Each method selects three heads. We average seven conditions with 384 test prompts per seed in each condition.');
    },
    dual(el){
      el.innerHTML=bars('Head selection method','Successful redirection (%)',['One set · 48 tests','By rule · direct attribution + 6 tests','By rule · selector + 6 tests','By rule · 48 tests'],d.dual,2)+
        note('Tests count individual heads per calibration example. We measured redirection on 384 new lists per model across 27 models.');
    },
  };
  document.querySelectorAll('figure[data-key]').forEach(fig=>{
    const el=fig.querySelector('.stage');
    try {
      draws[fig.dataset.key](el);
      fig.classList.add('ready');
    } catch (err) {
      el.replaceChildren();
      console.error(fig.dataset.key,err);
    }
  });

})();
