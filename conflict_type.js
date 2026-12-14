/********************** 
 * Conflict_Type *
 **********************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.4.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'conflict_type';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color('white'),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
flowScheduler.add(instr1RoutineBegin());
flowScheduler.add(instr1RoutineEachFrame());
flowScheduler.add(instr1RoutineEnd());
const sit_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(sit_loopLoopBegin(sit_loopLoopScheduler));
flowScheduler.add(sit_loopLoopScheduler);
flowScheduler.add(sit_loopLoopEnd);


flowScheduler.add(instr2RoutineBegin());
flowScheduler.add(instr2RoutineEachFrame());
flowScheduler.add(instr2RoutineEnd());
const lik_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(lik_loopLoopBegin(lik_loopLoopScheduler));
flowScheduler.add(lik_loopLoopScheduler);
flowScheduler.add(lik_loopLoopEnd);


flowScheduler.add(resultsRoutineBegin());
flowScheduler.add(resultsRoutineEachFrame());
flowScheduler.add(resultsRoutineEnd());
flowScheduler.add(save_dataRoutineBegin());
flowScheduler.add(save_dataRoutineEachFrame());
flowScheduler.add(save_dataRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'situations.xlsx', 'path': 'situations.xlsx'},
    {'name': 'likert.xlsx', 'path': 'likert.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var instr1Clock;
var situationClock;
var instr2Clock;
var likertClock;
var resultsClock;
var save_dataClock;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  // ======== НАСТРОЙКИ ========
  window.DATAPIPE_ID = 'vqhaTMxe3JSn';   // ID эксперимента из DataPipe
  window.SIT_POINTS  = 5;                    // баллов шкале за выбор варианта в ситуации
  window.SCALES      = ['CO', 'IN', 'AR', 'DI'];
  window.SCALE_NAMES = {CO: 'Конформист', IN: 'Индивидуалист', AR: 'Спорящий', DI: 'Дипломат'};
  window.score    = {CO: 0, IN: 0, AR: 0, DI: 0};   // набранные баллы
  window.maxScore = {CO: 0, IN: 0, AR: 0, DI: 0};   // максимально возможные баллы
  psychoJS._saveResults = 0;                        // PsychoJS сам не сохраняет — сохраняем через DataPipe
  
  // ======== графика ========
  const win = psychoJS.window;
  window.C = c => new util.Color(c);
  window.COL = {w: window.C('white'), h: window.C('#e3ecfa')};
  window.mkText = (name, pos, h, wrap) => new visual.TextStim({win: win, name: name, text: ' ', font: 'Arial',
    units: 'height', pos: pos, height: h, wrapWidth: wrap, color: window.C('black'), opacity: 1, depth: -30});
  window.mkRect = (name, pos, w, h) => new visual.Rect({win: win, name: name, units: 'height', width: w, height: h,
    pos: pos, lineWidth: 2, lineColor: window.C('#555555'), fillColor: window.C('white'), opacity: 1, depth: -21});
  window.mkButton = (name, x, y, w, h, th, wrap) => ({rect: window.mkRect(name + '_box', [x, y], w, h),
    txt: window.mkText(name + '_txt', [x, y], th, wrap), x: x, y: y, w: w, h: h});
  window.showBtn = (b, on) => { b.rect.setAutoDraw(on); b.txt.setAutoDraw(on); };
  window.over = (b, p) => Math.abs(p[0] - b.x) <= b.w / 2 && Math.abs(p[1] - b.y) <= b.h / 2;
  
  // ======== мышь и клавиши ========
  window.mouse = new core.Mouse({win: win});
  window.clickPrev = true;
  window.resetInput = () => { window.clickPrev = window.mouse.getPressed()[0] > 0; psychoJS.eventManager.clearEvents(); };
  // подсвечивает кнопку под курсором; возвращает номер кнопки, по которой только что кликнули (или -1)
  window.getClick = function (btns) {
    const pr = window.mouse.getPressed()[0] > 0, p = window.mouse.getPos();
    btns.forEach(b => b.rect.setFillColor(window.over(b, p) ? window.COL.h : window.COL.w));
    let hit = -1;
    if (pr && !window.clickPrev) hit = btns.findIndex(b => window.over(b, p));
    window.clickPrev = pr;
    return hit;
  };
  // возвращает номер нажатой цифровой клавиши (0 = «1») или -1
  window.getNumKey = function (n) {
    const list = Array.from({length: n}, (_, i) => String(i + 1));
    const keys = psychoJS.eventManager.getKeys({keyList: list});
    if (!keys.length) return -1;
    const k = (typeof keys[0] === 'string') ? keys[0] : keys[0].name;
    return parseInt(k) - 1;
  };
  
  // ======== экран-сообщение с кнопкой «Далее» ========
  window.msg = window.mkText('msg', [0, 0.08], 0.032, 1.3);
  window.nextBtn = window.mkButton('next', 0, -0.36, 0.36, 0.09, 0.03, 0.34);
  window.nextBtn.txt.setText('Далее');
  window.msgStart = function (text) {
    window.msg.setText(text); window.msg.setAutoDraw(true);
    window.showBtn(window.nextBtn, true); window.resetInput();
  };
  window.msgFrame = function () {
    const k = psychoJS.eventManager.getKeys({keyList: ['space', 'return']});
    return window.getClick([window.nextBtn]) === 0 || k.length > 0;
  };
  window.msgEnd = function () {
    window.msg.setAutoDraw(false); window.showBtn(window.nextBtn, false);
    window.nextBtn.rect.setFillColor(window.COL.w);
  };
  
  // ======== часть 1: ситуации ========
  window.prog     = window.mkText('prog', [0, 0.45], 0.022, 1.3);
  window.question = window.mkText('question', [0, 0.35], 0.032, 1.3);
  window.sitBtns  = [0.18, 0.02, -0.14, -0.30].map((y, i) => window.mkButton('opt' + (i + 1), 0, y, 1.3, 0.14, 0.025, 1.22));
  window.hint     = window.mkText('hint', [0, -0.44], 0.02, 1.3);
  
  // ======== часть 2: утверждения ========
  window.likNote   = window.mkText('lik_note', [0, 0.36], 0.024, 1.3);
  window.statement = window.mkText('statement', [0, 0.14], 0.04, 1.2);
  window.LIK_LABELS = ['Абсолютно не согласен', 'Скорее не согласен', 'Нейтрально', 'Скорее согласен', 'Полностью согласен'];
  window.likBtns = [-0.52, -0.26, 0, 0.26, 0.52].map((x, i) => {
    const b = window.mkButton('lik' + (i + 1), x, -0.17, 0.24, 0.16, 0.022, 0.22);
    b.txt.setText((i + 1) + '\n' + window.LIK_LABELS[i]);
    return b;
  });
  
  // ======== сохранение в DataPipe ========
  window.saved = false;
  window.sendData = function () {
    const rows = psychoJS.experiment._trialsData;
    const sess = {scr_w: window.innerWidth, scr_h: window.innerHeight, ua: navigator.userAgent};
    rows.forEach(r => Object.assign(r, sess));
    const keys = [...new Set(rows.flatMap(r => Object.keys(r)))];
    const esc = v => { if (v === undefined || v === null) return ''; const s = String(v);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const csv = [keys.map(esc).join(',')].concat(rows.map(r => keys.map(k => esc(r[k])).join(','))).join('\n');
    const filename = 'conflict_type_' + expInfo['participant'] + '_' + psychoJS.experiment._datetime + '.csv';
    return fetch('https://pipe.jspsych.org/api/data/', {
      method: 'POST', headers: {'Content-Type': 'application/json', Accept: '*/*'},
      body: JSON.stringify({experimentID: window.DATAPIPE_ID, filename: filename, data: csv})
    })
      .then(r => r.json())
      .then(d => { console.log(d); window.saved = true; })
      .catch(e => { console.error(e); window.saved = false; });
  };
  // Initialize components for Routine "instr1"
  instr1Clock = new util.Clock();
  // Initialize components for Routine "situation"
  situationClock = new util.Clock();
  // Initialize components for Routine "instr2"
  instr2Clock = new util.Clock();
  // Initialize components for Routine "likert"
  likertClock = new util.Clock();
  // Initialize components for Routine "results"
  resultsClock = new util.Clock();
  // Initialize components for Routine "save_data"
  save_dataClock = new util.Clock();
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcomeMaxDurationReached;
var welcomeMaxDuration;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcomeClock.reset();
    routineTimer.reset();
    welcomeMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('welcome.started', globalClock.getTime());
    welcomeMaxDuration = null
    // keep track of which components have finished
    welcomeComponents = [];
    
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (window.msgFrame()) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    for (const thisComponent of welcomeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome.stopped', globalClock.getTime());
    window.msgEnd();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instr1MaxDurationReached;
var instr1MaxDuration;
var instr1Components;
function instr1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instr1Clock.reset();
    routineTimer.reset();
    instr1MaxDurationReached = false;
    // update component parameters for each repeat
    window.msgStart('Часть 1. Ситуации\n\n' +
      'Прочитайте ситуацию и выберите вариант, который ближе всего к тому, как вы поступите.\n\n' +
      'Можно кликнуть по варианту или нажать клавишу с его номером (1–4).');
    psychoJS.experiment.addData('instr1.started', globalClock.getTime());
    instr1MaxDuration = null
    // keep track of which components have finished
    instr1Components = [];
    
    for (const thisComponent of instr1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instr1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr1' ---
    // get current time
    t = instr1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (window.msgFrame()) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instr1Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instr1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr1' ---
    for (const thisComponent of instr1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instr1.stopped', globalClock.getTime());
    window.msgEnd();
    // the Routine "instr1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var sit_loop;
function sit_loopLoopBegin(sit_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    sit_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'situations.xlsx',
      seed: undefined, name: 'sit_loop'
    });
    psychoJS.experiment.addLoop(sit_loop); // add the loop to the experiment
    currentLoop = sit_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisSit_loop of sit_loop) {
      snapshot = sit_loop.getSnapshot();
      sit_loopLoopScheduler.add(importConditions(snapshot));
      sit_loopLoopScheduler.add(situationRoutineBegin(snapshot));
      sit_loopLoopScheduler.add(situationRoutineEachFrame());
      sit_loopLoopScheduler.add(situationRoutineEnd(snapshot));
      sit_loopLoopScheduler.add(sit_loopLoopEndIteration(sit_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function sit_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(sit_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function sit_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var lik_loop;
function lik_loopLoopBegin(lik_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    lik_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'likert.xlsx',
      seed: undefined, name: 'lik_loop'
    });
    psychoJS.experiment.addLoop(lik_loop); // add the loop to the experiment
    currentLoop = lik_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisLik_loop of lik_loop) {
      snapshot = lik_loop.getSnapshot();
      lik_loopLoopScheduler.add(importConditions(snapshot));
      lik_loopLoopScheduler.add(likertRoutineBegin(snapshot));
      lik_loopLoopScheduler.add(likertRoutineEachFrame());
      lik_loopLoopScheduler.add(likertRoutineEnd(snapshot));
      lik_loopLoopScheduler.add(lik_loopLoopEndIteration(lik_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function lik_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(lik_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function lik_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var situationMaxDurationReached;
var situationMaxDuration;
var situationComponents;
function situationRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'situation' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    situationClock.reset();
    routineTimer.reset();
    situationMaxDurationReached = false;
    // update component parameters for each repeat
    window.cur_opts   = [optA, optB, optC, optD];
    window.cur_scales = [scaleA, scaleB, scaleC, scaleD];
    window.prog.setText('Часть 1 · ситуация ' + q_num + ' из 5');
    window.question.setText(question);
    window.sitBtns.forEach((b, i) => b.txt.setText((i + 1) + ')  ' + window.cur_opts[i]));
    window.hint.setText('Кликните по варианту или нажмите клавишу 1–4');
    [window.prog, window.question, window.hint].forEach(s => s.setAutoDraw(true));
    window.sitBtns.forEach(b => window.showBtn(b, true));
    window.choice = -1; window.t_start = performance.now();
    window.resetInput();
    psychoJS.experiment.addData('situation.started', globalClock.getTime());
    situationMaxDuration = null
    // keep track of which components have finished
    situationComponents = [];
    
    for (const thisComponent of situationComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var sitKey;
function situationRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'situation' ---
    // get current time
    t = situationClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    let sitKey = window.getClick(window.sitBtns);
    if (sitKey < 0) sitKey = window.getNumKey(4);
    if (sitKey >= 0) { window.choice = sitKey; continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of situationComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function situationRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'situation' ---
    for (const thisComponent of situationComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('situation.stopped', globalClock.getTime());
    [window.prog, window.question, window.hint].forEach(s => s.setAutoDraw(false));
    window.sitBtns.forEach(b => { window.showBtn(b, false); b.rect.setFillColor(window.COL.w); });
    if (window.choice >= 0) {
      const i = window.choice, sc = window.cur_scales[i];
      window.score[sc] += window.SIT_POINTS;
      [...new Set(window.cur_scales)].forEach(s => { window.maxScore[s] += window.SIT_POINTS; });
      psychoJS.experiment.addData('part', 'situations');
      psychoJS.experiment.addData('answer_num', i + 1);
      psychoJS.experiment.addData('answer_letter', ['А', 'Б', 'В', 'Г'][i]);
      psychoJS.experiment.addData('answer_scale', sc);
      psychoJS.experiment.addData('points', window.SIT_POINTS);
      psychoJS.experiment.addData('rt_ms', Math.round(performance.now() - window.t_start));
    }
    // the Routine "situation" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instr2MaxDurationReached;
var instr2MaxDuration;
var instr2Components;
function instr2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instr2Clock.reset();
    routineTimer.reset();
    instr2MaxDurationReached = false;
    // update component parameters for each repeat
    window.msgStart('Часть 2. Утверждения\n\n' +
      'Оцените, насколько каждое утверждение описывает вас, по шкале от 1 до 5:\n' +
      '1 — абсолютно не согласен, 2 — скорее не согласен, 3 — нейтрально, 4 — скорее согласен, 5 — полностью согласен.\n\n' +
      'Важно: ориентируйтесь на ваше типичное поведение в конфликтных или напряжённых ситуациях.\n\n' +
      'Можно кликнуть по варианту или нажать клавишу 1–5.');
    psychoJS.experiment.addData('instr2.started', globalClock.getTime());
    instr2MaxDuration = null
    // keep track of which components have finished
    instr2Components = [];
    
    for (const thisComponent of instr2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instr2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr2' ---
    // get current time
    t = instr2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (window.msgFrame()) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instr2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instr2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr2' ---
    for (const thisComponent of instr2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instr2.stopped', globalClock.getTime());
    window.msgEnd();
    // the Routine "instr2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var likertMaxDurationReached;
var likertMaxDuration;
var likertComponents;
function likertRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'likert' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    likertClock.reset();
    routineTimer.reset();
    likertMaxDurationReached = false;
    // update component parameters for each repeat
    window.prog.setText('Часть 2 · утверждение ' + item_num + ' из 20');
    window.likNote.setText('Насколько это утверждение описывает ваше типичное поведение в конфликтных или напряжённых ситуациях?');
    window.statement.setText(statement);
    window.hint.setText('Кликните по варианту или нажмите клавишу 1–5');
    [window.prog, window.likNote, window.statement, window.hint].forEach(s => s.setAutoDraw(true));
    window.likBtns.forEach(b => window.showBtn(b, true));
    window.choice = -1; window.t_start = performance.now();
    window.resetInput();
    psychoJS.experiment.addData('likert.started', globalClock.getTime());
    likertMaxDuration = null
    // keep track of which components have finished
    likertComponents = [];
    
    for (const thisComponent of likertComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var likKey;
function likertRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'likert' ---
    // get current time
    t = likertClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    let likKey = window.getClick(window.likBtns);
    if (likKey < 0) likKey = window.getNumKey(5);
    if (likKey >= 0) { window.choice = likKey; continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of likertComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function likertRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'likert' ---
    for (const thisComponent of likertComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('likert.stopped', globalClock.getTime());
    [window.prog, window.likNote, window.statement, window.hint].forEach(s => s.setAutoDraw(false));
    window.likBtns.forEach(b => { window.showBtn(b, false); b.rect.setFillColor(window.COL.w); });
    if (window.choice >= 0) {
      const r = window.choice + 1;
      window.score[scale] += r;
      window.maxScore[scale] += 5;
      psychoJS.experiment.addData('part', 'likert');
      psychoJS.experiment.addData('answer_num', r);
      psychoJS.experiment.addData('answer_scale', scale);
      psychoJS.experiment.addData('points', r);
      psychoJS.experiment.addData('rt_ms', Math.round(performance.now() - window.t_start));
    }
    // the Routine "likert" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var resultsMaxDurationReached;
var resultsMaxDuration;
var resultsComponents;
function resultsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'results' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    resultsClock.reset();
    routineTimer.reset();
    resultsMaxDurationReached = false;
    // update component parameters for each repeat
    {
    const S = window.SCALES, C = window.C;
    const ex = {}, pct = {};
    S.forEach(s => { ex[s] = window.maxScore[s] ? window.score[s] / window.maxScore[s] : 0; pct[s] = Math.round(100 * ex[s]); });
    const best = Math.max(...S.map(s => ex[s]));
    const lead = S.filter(s => Math.abs(ex[s] - best) < 1e-9);
    const typeRu = lead.map(s => window.SCALE_NAMES[s]).join(' / ');
    
    // строка с итогами в данные
    psychoJS.experiment.addData('part', 'result');
    S.forEach(s => {
      psychoJS.experiment.addData('score_' + s, window.score[s]);
      psychoJS.experiment.addData('max_' + s, window.maxScore[s]);
      psychoJS.experiment.addData('pct_' + s, pct[s]);
    });
    psychoJS.experiment.addData('type', lead.join('/'));
    psychoJS.experiment.addData('type_ru', typeRu);
    psychoJS.experiment.nextEntry();
    window.savePromise = window.sendData();   // отправляем данные сразу
    
    // экран результата
    window.resStims = [];
    const add = s => { s.setAutoDraw(true); window.resStims.push(s); return s; };
    const title = window.mkText('res_title', [0, 0.37], 0.042, 1.4);
    title.setText((lead.length > 1 ? 'Ваши ведущие типы в конфликте:\n' : 'Ваш тип в конфликте:\n') + typeRu);
    add(title);
    const sub = window.mkText('res_sub', [0, 0.25], 0.022, 1.4);
    sub.setText('Выраженность каждой шкалы — в % от максимально возможного балла');
    add(sub);
    const X0 = -0.25, FULL = 0.7, BH = 0.07;
    S.slice().sort((a, b) => ex[b] - ex[a]).forEach((s, k) => {
      const y = 0.12 - k * 0.13;
      const isLead = lead.includes(s);
      add(new visual.Rect({win: psychoJS.window, name: 'track_' + s, units: 'height', width: FULL, height: BH,
        pos: [X0 + FULL / 2, y], lineWidth: 1, lineColor: C('#999999'), fillColor: C('#eeeeee'), opacity: 1, depth: -21}));
      const w = Math.max(0.002, FULL * ex[s]);
      const col = isLead ? '#2f5f9e' : '#9bb3d4';
      add(new visual.Rect({win: psychoJS.window, name: 'bar_' + s, units: 'height', width: w, height: BH,
        pos: [X0 + w / 2, y], lineWidth: 1, lineColor: C(col), fillColor: C(col), opacity: 1, depth: -22}));
      const nm = window.mkText('name_' + s, [X0 - 0.2, y], 0.032, 0.38); nm.setText(window.SCALE_NAMES[s]); add(nm);
      const pc = window.mkText('pct_' + s, [X0 + FULL + 0.09, y], 0.032, 0.2); pc.setText(pct[s] + '%'); add(pc);
    });
    window.finBtn = window.mkButton('fin', 0, -0.41, 0.36, 0.08, 0.028, 0.34);
    window.finBtn.txt.setText('Завершить');
    window.showBtn(window.finBtn, true);
    window.resetInput();
    }
    psychoJS.experiment.addData('results.started', globalClock.getTime());
    resultsMaxDuration = null
    // keep track of which components have finished
    resultsComponents = [];
    
    for (const thisComponent of resultsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function resultsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'results' ---
    // get current time
    t = resultsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    const finKeys = psychoJS.eventManager.getKeys({keyList: ['space', 'return']});
    if (window.getClick([window.finBtn]) === 0 || finKeys.length > 0) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of resultsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function resultsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'results' ---
    for (const thisComponent of resultsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('results.stopped', globalClock.getTime());
    window.resStims.forEach(s => s.setAutoDraw(false));
    window.showBtn(window.finBtn, false);
    // the Routine "results" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var save_dataMaxDurationReached;
var save_dataMaxDuration;
var save_dataComponents;
function save_dataRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'save_data' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    save_dataClock.reset();
    routineTimer.reset();
    save_dataMaxDurationReached = false;
    // update component parameters for each repeat
    window.msg.setText('Сохраняем ответы…');
    window.msg.setAutoDraw(true);
    (window.savePromise || window.sendData()).then(() => {
      window.msg.setAutoDraw(false);
      if (window.saved) quitPsychoJS('Спасибо! Ваши ответы сохранены. Окно можно закрыть.', true);
      else quitPsychoJS('Не удалось сохранить ответы. Пожалуйста, сообщите исследователю.', false);
    });
    psychoJS.experiment.addData('save_data.started', globalClock.getTime());
    save_dataMaxDuration = null
    // keep track of which components have finished
    save_dataComponents = [];
    
    for (const thisComponent of save_dataComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function save_dataRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'save_data' ---
    // get current time
    t = save_dataClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of save_dataComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function save_dataRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'save_data' ---
    for (const thisComponent of save_dataComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('save_data.stopped', globalClock.getTime());
    // the Routine "save_data" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
