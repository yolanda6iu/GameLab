// Local replay of a small subset of the garment tools. No editor transport.
(() => {
  'use strict';
  const schemas = {
    coatcollar: {steps:['check','put','undo'], key:'PART', values:['coat','rain','all']},
    clothfix: {steps:['check','apply','undo','save'], key:'SET', values:['coat','trousers']}
  };
  // Script, arguments, expected acceptance, recorded acceptance in the original dry run.
  const cases = [
    ['coatcollar','put PART=rain PART=coat',false,true],
    ['coatcollar','put PART=coat EXTRA',false,true],
    ['coatcollar','check PART=coat STEP=undo',false,true],
    ['coatcollar','put PART=rain',true,true],
    ['coatcollar','check PART=coat',true,true],
    ['coatcollar','undo PART=all',true,true],
    ['clothfix','apply SET=coat',true,true],
    ['clothfix','undo SET=trousers',true,true],
    ['coatcollar','put',false,false],
    ['coatcollar','put PART=wrong',false,false],
    ['coatcollar','save PART=coat',false,false],
    ['coatcollar','put PART=coat SET=shelf',false,false],
    ['clothfix','apply',false,false],
    ['clothfix','apply SET=jacket',false,false],
    ['clothfix','invent SET=coat',false,false],
    ['coatboth','undo',false,false]
  ];
  function check(script, text) {
    if (!Object.hasOwn(schemas,script)) return 'fixed';
    const {steps,key,values}=schemas[script];
    const [step,...args]=text.trim().split(/\s+/);
    if (!steps.includes(step)) return 'operation';
    if (!args.length) return 'missing';
    let seen=false;
    for (const arg of args) {
      const pair=arg.split('=');
      if (pair.length!==2 || !pair[0] || !pair[1]) return 'format';
      if (pair[0]==='STEP') return 'step';
      if (pair[0]!==key) return 'key';
      if (seen) return 'duplicate';
      if (!values.includes(pair[1])) return 'value';
      seen=true;
    }
    return 'accept';
  }
  // The archived collar job list has one coat material and no rain shell job.
  // Resolve only the static target list, without assuming any live editor state.
  function collarTargets(script, text) {
    if (script!=='coatcollar' || check(script,text)!=='accept') return null;
    const part=text.trim().split(/\s+/)[1].split('=')[1];
    return part==='rain' ? 0 : 1;
  }
  window.DalbitRequests = {check,cases,collarTargets};
})();
