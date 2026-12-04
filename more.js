/* NPM Exam Prep: topic map, calculations and graphs, system drills, guide additions. */
(function(){
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const words=["","one","two","three","four","five","six","seven"];
const D=window.NPM_DRILLS||[];
let st={ans:{},mk:{},rev:{},sys:"resp"};
try{const s=JSON.parse(localStorage.getItem("npmPrep2")||"null");if(s)st=Object.assign(st,s)}catch(e){}
const save=()=>{try{localStorage.setItem("npmPrep2",JSON.stringify(st))}catch(e){}};

const css=document.createElement("style");
css.textContent=`
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}
.chip{min-height:40px;padding:0 14px;border-radius:20px;font-weight:600;font-size:14px}
.chip.on{background:var(--red);color:#fff;border-color:var(--red)}
.chip small{font-weight:500;opacity:.8;margin-left:6px}
.tm{border-top:2px solid var(--ink);padding:14px 0 6px;margin-top:22px}
.tm h3{margin:0 0 4px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.tm .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:6px 28px}
.tm h4{font-size:14px;margin:12px 0 2px;color:var(--teal);font-weight:600}
.tm h4.r{color:var(--mute)}
.tm ul{margin:4px 0;padding-left:18px;font-size:15px}.tm li{margin:3px 0}
.linkbtn{min-height:36px;font-size:14px;padding:0 12px}
.fx{background:var(--paper);border-radius:6px;padding:14px 16px;margin:10px 0}
.fx b.f{display:block;font-weight:600}
.fx .ex{color:var(--mute);font-size:15px;margin-top:6px}
.fx .ex b{color:var(--ink);font-weight:600}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px;margin:12px 0}
.fig{background:var(--paper);border-radius:6px;padding:12px 14px}
.fig svg{width:100%;height:auto;display:block;color:var(--ink)}
.fig p{font-size:14px;color:var(--mute);margin:8px 0 0}
.fig svg text{font:12px "Public Sans",system-ui,sans-serif;fill:currentColor}
.dsum{font-weight:700;margin-right:auto}
.cpsi{border-top:1px solid var(--line);margin-top:10px;padding:10px 0 2px}
.cpsd{border-top:1px solid var(--line);padding:2px 0}
.cpsd summary{cursor:pointer;font-weight:600;font-size:17px;padding:11px 0;min-height:44px}
.cpsd summary span{font-size:13px;font-weight:500;color:var(--mute);margin-left:6px;white-space:nowrap}
.cpsd summary:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.cpsd ul{margin:0 0 12px;padding-left:20px;font-size:15px}.cpsd li{margin:5px 0}
.cpsd .fl{margin:0 0 2px;font-size:14px;font-weight:600;color:var(--warn)}
.cpsd ul.flu{border-left:3px solid var(--warn);padding-left:22px;margin-left:2px}
.player{background:var(--paper);border-radius:6px;padding:12px 16px;margin:0 0 14px;position:sticky;top:52px;z-index:3}
.player .pl-t{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:baseline;margin-bottom:8px}.player .pl-t span{color:var(--mute);font-size:15px}
.player .pl-b{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.player select{min-height:44px;font:inherit;padding:0 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}
.player button:disabled{opacity:.5;cursor:default}
.player select{max-width:100%}.player .pl-n{font-size:13px;color:var(--mute);margin:8px 0 0}
.cpsd audio{width:100%;margin:0 0 10px}
.sayrow{margin:0 0 10px}.cpsd.playing>summary{color:var(--redink)}
li.sayon{background:var(--tealbg);border-radius:4px;box-shadow:0 0 0 4px var(--tealbg)}
.gform fieldset{border:0;padding:0;margin:0 0 18px}.gform legend{font-weight:600;margin-bottom:8px;padding:0}
.gsys{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:2px 18px}
.gsys label{display:flex;align-items:center;gap:8px;min-height:40px;cursor:pointer}.gsys input{width:20px;height:20px;accent-color:var(--red);flex:none}
.gsys span{color:var(--mute);font-size:13px;margin-left:auto}
.gsrc{font-weight:500;font-size:13px;color:var(--mute);white-space:nowrap;margin-left:6px}
.cpsbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}
.cpsbar label{font-weight:600;font-size:14px;flex:1 1 100%}
.cpsbar input{flex:1 1 220px;min-height:44px;font:inherit;padding:0 12px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}
.cpsbar input:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.cpsi h4.ct{font-size:17px;margin:0 0 4px;color:var(--ink);font-weight:600}
.cpsi h4.ct span{font-size:13px;font-weight:500;color:var(--mute);margin-left:6px;white-space:nowrap}`;
document.head.appendChild(css);

/* ---------- Topic map ---------- */
const T=[
["resp","Respiratory",
 ["Volume-pressure loops and ventilator waveforms: label axes, compliance, FRC; causes of low compliance","Fetal lung fluid clearance and TTN","Caffeine: mechanism, effects, CAP trial outcomes at each follow-up age","Surfactant: methods of delivery, uses beyond RDS, CPS position","PPHN and inhaled nitric oxide: mechanism, adverse effects, other therapies","BPD: prevention strategies and the CPS postnatal steroid statement","The abnormal gas or sudden deterioration on a ventilator; HFOV adjustments","Formulas: OI, A-a gradient, mean airway pressure, ventilation index"],
 ["CDH: delivery room, ventilation strategy, prognostic markers, follow-up","Reading a chest radiograph: RDS, pneumothorax, pneumomediastinum, line and tube position","Air transport and the gas laws","Stages of lung development; causes of pulmonary hypoplasia","Pulmonary hemorrhage: mechanisms and management","CPAM and sequestration: counselling, when to resect","Laryngeal mask: indications and limits","Premedication for intubation","Non-invasive support; high flow versus low flow","Meconium aspiration pathophysiology","Apnea of prematurity: definition and types","Congenital central hypoventilation; nasal obstruction and choanal atresia","Oxygen dissociation curve shifts; Laplace's law; time constant"]],
["resus","Resuscitation and thermoregulation",
 ["NRP: when to intubate, the steps when PPV is not working, questions to ask when there is no response to compressions","Preparing for a birth under 32 weeks","Deferred cord clamping and cord milking: benefits, harms, who should not have it","Heat loss: four routes with examples; neutral thermal environment; how newborns generate heat"],
 ["Self-inflating bag versus T-piece","Sustained inflation: why it is not recommended","Difficult airway at birth (micrognathia): alternatives to intubation","Complications of hypothermia in a preterm infant","Why 100% oxygen is harmful"],null],
["cardio","Cardiology",
 ["PDA: echo markers, describing the shunt, factors in the decision to treat, medical versus surgical closure, problems after ligation","ECG recognition: SVT, WPW, hyperkalemia, sinus tachycardia","Vasoactive drugs as a table: receptor, action, indication, adverse effect","Shock by type: investigations and one intervention each","Prostaglandin: indications and long-term effects","Hyperoxia test, TGA and septostomy; differential and reverse differential cyanosis","Central line tip position on a radiograph; how to confirm; complications"],
 ["HLHS and other CHD: predictors of neurodevelopmental outcome","Fetal bradycardia, complete heart block and neonatal lupus; familial long QT","Cardiac output and determinants of stroke volume","Heart failure: non-cardiac causes; mechanisms","ECMO: indications and complications","22q11.2 and the lesions it brings","Hypertrophic cardiomyopathy in the infant of a diabetic mother","Echo markers of pulmonary hypertension","Tet spell management; innocent murmurs (peripheral pulmonary stenosis)","Fetal-to-neonatal circulatory transition","Pulse oximetry screening"]],
["neuro","Neurology and eye",
 ["HIE: CPS cooling criteria, how cooling protects, aEEG backgrounds, predictors of outcome, why MRI","Neonatal seizures: causes by age, first investigations, drug mechanisms","Grade IV hemorrhage and post-hemorrhagic ventricular dilatation on ultrasound","ROP: CPS screening, phases, stages, plus disease, how laser works","Cerebral palsy: definition and management of reduced range of movement"],
 ["Fetal ventriculomegaly: work-up and counselling with percentages","Term-equivalent MRI and prognosis","Perinatal stroke: investigations in mother and baby","Magnesium sulfate: mechanism and trial evidence","Neurocutaneous syndromes: tuberous sclerosis, Sturge-Weber","Leukocoria, cataract and ptosis: differential","The floppy infant: myotonic dystrophy, myasthenia, Pompe","Periventricular cysts; porencephaly and outcome","Myelomeningocele: admission orders","Hyponatremic seizure in meningitis"]],
["id","Infection and immunology",
 ["Congenital CMV: features, test, treatment and its adverse effect","Congenital syphilis: features, infant evaluation, treatment","Early-onset sepsis: CPS risk factors, organisms, GBS","TORCH pathogens and how each is transmitted","Infection control: isolation by organism, preventing hospital-acquired infection","Why preterm infants are immunocompromised"],
 ["HSV: diagnosis in mother and baby, treatment","Unknown maternal HIV status in labour","Hepatitis C exposure","SCID on the newborn screen","Candida: presentation, risk factors, fluconazole prophylaxis","Listeria","Varicella exposure in the NICU","RSV prevention","Coagulase-negative staphylococcus: infection or contaminant","Antimicrobial pharmacodynamics; choosing dose and interval","Leukocyte adhesion deficiency","Breast milk given to the wrong infant"]],
["gi","GI, surgery and nutrition",
 ["NEC: radiograph findings, immediate management, complications, prevention, risk factors in term infants","Gastroschisis and omphalocele: stabilization, associations, causes of bowel injury and death","PN-associated cholestasis: mechanism and what to change","Human milk: donor milk, pasteurization, freezing, fortifier contents","The obstructed newborn: malrotation, duodenal atresia, Hirschsprung, meconium ileus"],
 ["Growth, energy and protein targets","Minimal enteral feeding","Short bowel syndrome","Esophageal atresia with fistula: pre-operative work-up, later stridor","Trace elements: deficiency and excess","Conjugated jaundice work-up; Alagille","Reflux and domperidone","Anorectal malformation: fistula sites","Probiotics and lactoferrin","Jaundice advice by phone to a community doctor","Transition from parenteral to enteral feeds"]],
["heme","Hematology and bilirubin",
 ["Polycythemia: complications and the partial exchange calculation","Thrombocytopenia: differential and first steps","Deferred cord clamping: benefits and harms","Anemia of prematurity: causes, prevention, transfusion thresholds, why erythropoietin is not routine","Jaundice: risk factors, investigations, how phototherapy works"],
 ["Fetal versus adult red cells and hemoglobin chains","Subgaleal hemorrhage; scalp swellings; vitamin K","Blueberry muffin rash","Thrombosis and why newborns clot","Hemophilia carrier: delivery plan","Oxygen content calculation","Leukemoid reaction versus leukemia","Complications of transfusion and exchange transfusion","Methemoglobinemia; Apt and Kleihauer-Betke tests"]],
["endo","Endocrine",
 ["Hypoglycemia: physiology, critical sample, hyperinsulinism, GIR calculation","Atypical genitalia: counselling, examination, tests, hormone patterns","Maternal Graves disease: predicting and managing neonatal thyrotoxicosis","Thyroid screening: T4 versus TSH; hypothyroxinemia of prematurity"],
 ["Hypocalcemia: causes","Septo-optic dysplasia and hypopituitarism","Hyperglycemia","Beckwith-Wiedemann syndrome","Congenital adrenal hyperplasia","Placental glucose transport","Hypermagnesemia"]],
["renal","Renal and fluids",
 ["Hyponatremia and hypernatremia: causes, calculations, safe correction","Oliguria: FENa and what to do next","Antenatal hydronephrosis and posterior urethral valves","Echogenic kidneys and nephrocalcinosis"],
 ["Preterm versus term kidney; why creatinine misleads","Insensible water loss","Potassium correction and safe rates","Bartter syndrome","Congenital nephrotic syndrome","Abdominal mass in a newborn","Body water compartments across gestation","Adult consequences of neonatal kidney injury"]],
["gen","Genetics and metabolic",
 ["22q11.2 deletion","Trisomy 21: early features and associations","Suspected inborn error: hyperammonemia pattern, first tests","Beckwith-Wiedemann; imprinting and uniparental disomy","Recognizing a syndrome from a description or photograph: trisomy 18, Turner, Noonan, Goldenhar, Alagille, Prader-Willi"],
 ["Achondroplasia; osteogenesis imperfecta","Congenital myotonic dystrophy","Galactosemia","Microarray and cell-free DNA screening","Newborn screening: what is universal, what transfusion invalidates","Samples after an unexplained metabolic death","Craniosynostosis syndromes","Radial ray defects with heart disease","Ear tags and pits","Pompe disease; Tay-Sachs"]],
["mfm","Maternal-fetal medicine",
 ["Antenatal corticosteroids: effects, repeat courses","Magnesium sulfate","Polyhydramnios and oligohydramnios; where amniotic fluid comes from and goes","Counselling at the limit of viability (CPS shared decision-making)","Twin-twin transfusion","Hydrops: definition and causes by system"],
 ["Screening: AFP, nuchal translucency, serum markers, soft markers","Biophysical profile and fetal heart rate tracings","Maternal disease: SLE, myasthenia, diabetes, obesity, thyroid","Maternal drugs: SSRIs, beta-blockers, ACE inhibitors, biologics, opioids","Echogenic bowel; ventriculomegaly","Growth restriction: risk factors, Dopplers","Fetal markers of renal function","Contraindications to breastfeeding"]],
["dev","Development and follow-up",
 ["Bayley scales: domains, strengths, limits","Why outcomes are measured at 18–24 months","Cerebral palsy: risk factors, early signs, management","Autism: early signs and screening","Late preterm outcomes","Outcomes in congenital heart disease"],
 ["Developmental coordination disorder","Transient dystonia","Head shape: positional versus synostosis","Kangaroo care; developmental care","Early intervention","HINE and general movements","Hearing: risk factors and screening tests","Discharge readiness","Fetal alcohol features","Brachial plexus injury","Long-term lung outcomes of BPD"]],
["skin","Dermatology and MSK",
 ["Benign pustular rashes: pustular melanosis, erythema toxicum, neonatal acne","Collodion baby","Incontinentia pigmenti","Subcutaneous fat necrosis after cooling","Port-wine stain and Sturge-Weber"],
 ["Giant melanocytic nevus","Leukemia cutis","Sucking blister","Zinc deficiency","Fractures and metabolic bone disease","Hip dysplasia","The arm that does not move"]],
["pharm","Pharmacology and pain",
 ["Vasoactive drugs","Caffeine","Opioids, dexmedetomidine, phenobarbital, midazolam: mechanism and adverse effects","Indomethacin and ibuprofen","Procedural pain: why it matters, non-drug and drug measures"],
 ["Antimicrobial pharmacodynamics","Domperidone","Drugs in breast milk","Neonatal abstinence: signs, non-drug care, drug classes","Medication errors and reconciliation","Volume of distribution, clearance, half-life"]],
["ethics","Ethics, research and QI",
 ["The four principles applied to a case","Consent and its barriers","Disagreement between team and family","Study design, 2×2 tables, risk and NNT","CONSORT","PDSA and audit cycles","Disclosure after an adverse event"],
 ["Micro, meso and macro systems","Research data privacy","Capacity and staffing crises","Organ donation","Critical appraisal, including qualitative studies","ROC curves; sample size","Relationships with industry","NICU design: noise, single rooms","Family Integrated Care","Vaccine hesitancy; Baby-Friendly Initiative"]]
];
function renderTopics(){
  let h=`<h2 class="t">High-yield topic map</h2>
  <p class="lead">Built from the by-system and by-year topic lists in your materials, 2009 to 2025. It shows which subjects come up and how often. It does not reproduce exam questions.</p>
  <div class="note"><b>CPS statements.</b> Many questions come straight from CPS statements. The CPS statements tab digests each one, and the CPS drill tests them.</div>\n  <div class="note"><b>How questions are asked.</b> Expect many items built on an image (chest or abdominal radiograph, ECG, aEEG, cranial ultrasound, skin or dysmorphology photograph, a loop to label), calculations where you must show your work, and tables to complete, such as drug, receptor, indication and adverse effect.</div>`;
  T.forEach(t=>{const has=t[4]!==null&&D.some(d=>d.id===t[0]);
    h+=`<div class="tm"><h3>${esc(t[1])}${has?`<button class="linkbtn" data-d="go" data-s="${t[0]}">Open drill</button>`:""}</h3>
    <div class="cols"><div><h4>Comes up most years</h4><ul>${t[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
    <div><h4 class="r">Regular</h4><ul>${t[3].map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div></div>`});
  $("v-topics").innerHTML=h;
}

/* ---------- Calculations and graphs ---------- */
const F=(f,ex)=>`<div class="fx"><b class="f">${f}</b>${ex?`<div class="ex">${ex}</div>`:""}</div>`;
function renderCalc(){
  $("v-calc").innerHTML=`<h2 class="t">Calculations and graphs</h2>
  <p class="lead">Write the formula, substitute the numbers, then give the answer with units. Marks are given for the working.</p>

  <h3>Sodium, potassium and water</h3>
  ${F("Sodium deficit (mmol) = (target Na − current Na) × 0.6 × weight (kg)","<b>Example.</b> 2 kg, Na 125, target 135: 10 × 0.6 × 2 = <b>12 mmol</b>. Raise sodium by no more than 10–12 mmol/L in 24 hours unless there are seizures.")}
  ${F("Sodium content: 0.2% NaCl = 34 mmol/L · 0.45% = 77 · 0.9% = 154 · 3% = 513","<b>Example.</b> 2 kg on D10/0.2% NaCl at 10 mL/h: fluid = 240 mL/day = <b>120 mL/kg/day</b>; sodium = 34 × 0.24 L = 8.2 mmol/day = <b>4.1 mmol/kg/day</b>.")}
  ${F("Free water deficit (L) = 0.6 × weight × (current Na ÷ target Na − 1)","<b>Example.</b> 2.4 kg, Na 165, target 145: 0.6 × 2.4 × 0.138 = <b>0.2 L</b>. Shortcut: 4 mL/kg for each 1 mmol/L you want to drop. Replace over 48–72 hours.")}
  ${F("Hypertonic saline for a hyponatremic seizure: 3% NaCl 2–5 mL/kg over 10–15 minutes","About 1.2 mL/kg of 3% raises sodium by 1 mmol/L (513 mmol/L ÷ 0.6 L/kg).")}
  ${F("Potassium deficit (mmol) = (target K − current K) × 0.3 × weight","<b>Example.</b> 2 kg, K 2.0, target 4.0: 2 × 0.3 × 2 = <b>1.2 mmol</b>. Peripheral rate is usually limited to 0.5 mmol/kg/h with ECG monitoring: here 1 mmol/h. Follow your unit's policy.")}
  ${F("FENa (%) = (urine Na × plasma creatinine) ÷ (plasma Na × urine creatinine) × 100","<b>Example.</b> Urine Na 20, plasma Na 130, urine creatinine 2000 µmol/L, plasma creatinine 100 µmol/L: (20 × 100) ÷ (130 × 2000) × 100 = <b>0.8%</b>. In a term infant, below 1% suggests prerenal oliguria (give volume) and above 2.5–3% suggests intrinsic injury. Preterm infants under 32 weeks waste sodium, so higher values can be normal.")}
  ${F("Anion gap = Na − (Cl + HCO₃), normally about 8–16 mmol/L · Osmolality ≈ 2 × Na + glucose + urea (all mmol/L)")}
  ${F("Corrected calcium = measured Ca + 0.02 × (40 − albumin in g/L)","<b>Example.</b> Ca 1.80, albumin 25: 1.80 + 0.30 = <b>2.10 mmol/L</b>. An ionized calcium is better.")}

  <h3>Glucose</h3>
  ${F("GIR (mg/kg/min) = (% dextrose × mL/h) ÷ (6 × weight) = (% dextrose × mL/kg/day) ÷ 144","<b>Example.</b> 4 kg on D15 at 15 mL/h: 225 ÷ 24 = <b>9.4 mg/kg/min</b>. D10 at 100 mL/kg/day: 1000 ÷ 144 = <b>6.9</b>. Normal term hepatic production is 4–6; a need above 8–10 points to hyperinsulinism.")}

  <h3>Blood</h3>
  ${F("Partial exchange for polycythemia (mL) = blood volume × (observed Hct − desired Hct) ÷ observed Hct","Blood volume is about 85 mL/kg at term. <b>Example.</b> 3.2 kg, Hct 0.75 to 0.55: 272 × 0.20 ÷ 0.75 = <b>73 mL</b> of normal saline.")}
  ${F("Double-volume exchange = 2 × 85 mL/kg (90–100 mL/kg in preterm infants)","<b>Example.</b> 3 kg: <b>510 mL</b>. It removes about 85% of the infant's red cells and roughly halves bilirubin, with rebound.")}
  ${F("Oxygen content (mL/dL) = 1.34 × Hb (g/dL) × SaO₂ + 0.003 × PaO₂ (mmHg)","<b>Example.</b> Hb 99 g/L, SaO₂ 0.99, PaO₂ 80: 13.1 + 0.24 = <b>13.4</b>. Transfusing to 120 g/L gives 15.9 + 0.24 = <b>16.2</b>. Raising FiO₂ so PaO₂ is 250 adds only dissolved oxygen: 13.3 + 0.75 = <b>14.0</b>. Transfusion raises content more.")}
  ${F("Oxygen delivery = cardiac output × oxygen content · Oxygen consumption = cardiac output × (arterial − venous content)")}

  <h3>Respiratory</h3>
  ${F("Oxygenation index = MAP × FiO₂ × 100 ÷ PaO₂","<b>Example.</b> MAP 15, FiO₂ 1.0, PaO₂ 50: <b>30</b>. Above 15–25 is moderate to severe; around 40 is the usual ECMO threshold.")}
  ${F("Alveolar PO₂ = FiO₂ × (barometric pressure − 47) − PaCO₂ ÷ 0.8 · A-a gradient = PAO₂ − PaO₂","<b>Example.</b> FiO₂ 1.0, PaCO₂ 40, PaO₂ 50 at sea level: PAO₂ = 713 − 50 = 663; gradient = <b>613 mmHg</b>. A normal gradient with hypoxemia means hypoventilation; a very high gradient that does not respond to oxygen means shunt.")}
  ${F("Mean airway pressure = K × (PIP − PEEP) × Ti ÷ (Ti + Te) + PEEP","<b>Example.</b> PIP 20, PEEP 5, Ti 0.4 s, Te 0.6 s, K = 1: 15 × 0.4 + 5 = <b>11 cm H₂O</b>. MAP rises with PEEP, PIP, inspiratory time, rate and flow.")}
  ${F("Ventilation index = rate × PIP × PaCO₂ ÷ 1000","<b>Example.</b> 40 × 25 × 60 ÷ 1000 = <b>60</b>.")}
  ${F("Compliance = ΔV ÷ ΔP · Resistance = ΔP ÷ flow · Time constant = resistance × compliance","One time constant empties 63% of the volume, three 95%, five 99%. Short in RDS (stiff lung), long in airway obstruction such as meconium aspiration or BPD.")}
  ${F("Minute ventilation: conventional = rate × tidal volume; HFOV ≈ frequency × (tidal volume)² · Alveolar ventilation = (tidal volume − dead space) × rate")}
  ${F("Laplace: P = 2T ÷ r","Small alveoli with high surface tension need more pressure to stay open and empty into larger ones. Surfactant lowers surface tension most at low volume, which stabilizes them.")}
  ${F("Boyle: P₁V₁ = P₂V₂ · Dalton: total pressure = sum of partial pressures","At altitude trapped gas expands and the partial pressure of oxygen falls.")}

  <h3>Circulation and drugs</h3>
  ${F("Cardiac output = heart rate × stroke volume · Mean BP = diastolic + ⅓ × (systolic − diastolic)","Stroke volume depends on preload, afterload and contractility. <b>Example.</b> HR 150, stroke volume 1.5 mL/kg: <b>225 mL/kg/min</b> (normal about 150–300).")}
  ${F("Volume of distribution (L/kg) = dose (mg/kg) ÷ plasma concentration (mg/L) · Clearance = k × Vd · Half-life = 0.693 × Vd ÷ clearance","<b>Example.</b> Phenobarbital 20 mg/kg gives a level of 20 mg/L: Vd = <b>1.0 L/kg</b>.")}

  <h3>Study numbers</h3>
  ${F("Relative risk = risk in exposed ÷ risk in unexposed · Odds ratio = (a ÷ b) ÷ (c ÷ d) · Attributable risk = risk difference","<b>Example.</b> 15 of 100 treated and 20 of 100 controls have the outcome: RR = <b>0.75</b>; OR = (15 ÷ 85) ÷ (20 ÷ 80) = <b>0.71</b>; ARR 5%; NNT <b>20</b>.")}
  ${F("Likelihood ratio + = sensitivity ÷ (1 − specificity) · Likelihood ratio − = (1 − sensitivity) ÷ specificity","Sensitivity and specificity belong to the test. Predictive values change with prevalence.")}

  <h3>Graphs you may be asked to label or read</h3>
  <div class="figs">
   <div class="fig"><svg viewBox="0 0 300 220" role="img" aria-label="Volume-pressure loops: normal and low compliance">
    <line x1="40" y1="190" x2="285" y2="190" stroke="currentColor"/><line x1="40" y1="190" x2="40" y2="15" stroke="currentColor"/>
    <text x="150" y="212">Pressure (cm H₂O)</text><text x="14" y="120" transform="rotate(-90 14 120)">Volume (mL)</text>
    <path d="M60 180 C120 175 150 120 175 45 C130 60 85 120 60 180Z" fill="none" stroke="#0d8a96" stroke-width="2.5"/>
    <line x1="60" y1="180" x2="175" y2="45" stroke="#0d8a96" stroke-dasharray="4 4"/>
    <path d="M60 180 C150 178 215 150 262 108 C200 122 120 160 60 180Z" fill="none" stroke="#c0392b" stroke-width="2.5"/>
    <line x1="60" y1="180" x2="262" y2="108" stroke="#c0392b" stroke-dasharray="4 4"/>
    <text x="120" y="40">Normal</text><text x="205" y="98">Low compliance</text>
    <text x="143" y="133">insp.</text><text x="70" y="92">exp.</text><text x="48" y="204">PEEP</text>
   </svg><p>Inspiration is the lower, right-hand limb and expiration the upper limb. The dashed line joins end-expiration to end-inspiration; its slope is compliance. A flat loop pushed to the right means stiff lungs. A beak at the top means overdistension. A loop that does not close means a leak.</p></div>

   <div class="fig"><svg viewBox="0 0 300 220" role="img" aria-label="aEEG background patterns">
    <g stroke="currentColor" stroke-width=".5" opacity=".5"><line x1="30" y1="25" x2="295" y2="25"/><line x1="30" y1="95" x2="295" y2="95"/><line x1="30" y1="150" x2="295" y2="150"/><line x1="30" y1="195" x2="295" y2="195"/></g>
    <text x="2" y="29">100</text><text x="8" y="99">10</text><text x="14" y="154">5</text><text x="14" y="199">0</text>
    <rect x="36" y="62" width="44" height="72" fill="#0d8a96"/><rect x="88" y="66" width="44" height="100" fill="#0d8a96" opacity=".75"/>
    <rect x="140" y="170" width="44" height="16" fill="#c0392b"/><g stroke="#c0392b" stroke-width="2"><line x1="146" y1="170" x2="146" y2="60"/><line x1="156" y1="170" x2="156" y2="78"/><line x1="165" y1="170" x2="165" y2="52"/><line x1="176" y1="170" x2="176" y2="70"/></g>
    <rect x="192" y="140" width="44" height="40" fill="#c0392b" opacity=".8"/><rect x="244" y="180" width="44" height="12" fill="#c0392b" opacity=".6"/>
    <text x="42" y="214">CNV</text><text x="94" y="214">DNV</text><text x="152" y="214">BS</text><text x="200" y="214">CLV</text><text x="256" y="214">FT</text><text x="34" y="14">µV (semi-log scale)</text>
   </svg><p>Continuous normal voltage: lower margin above 5 and upper above 10 µV. Discontinuous: lower margin below 5, upper above 10. Burst suppression: flat baseline with high-voltage bursts. Continuous low voltage: upper margin below 10. Flat trace: below 5. Seizures show as a sudden rise in the lower margin; check the raw trace.</p></div>

   <div class="fig"><svg viewBox="0 0 300 220" role="img" aria-label="ROC curve">
    <line x1="40" y1="190" x2="230" y2="190" stroke="currentColor"/><line x1="40" y1="190" x2="40" y2="20" stroke="currentColor"/>
    <line x1="40" y1="190" x2="220" y2="28" stroke="currentColor" stroke-dasharray="4 4"/>
    <path d="M40 190 C45 90 90 40 220 28" fill="none" stroke="#0d8a96" stroke-width="2.5"/>
    <path d="M40 190 C80 140 150 70 220 28" fill="none" stroke="#c0392b" stroke-width="2.5"/>
    <text x="80" y="212">1 − specificity</text><text x="14" y="140" transform="rotate(-90 14 140)">Sensitivity</text>
    <text x="98" y="88">AUC 0.9</text><text x="150" y="118">AUC 0.6</text><text x="160" y="170">chance 0.5</text>
   </svg><p>The curve plots sensitivity against 1 − specificity at every cut-off. The area under it is the chance the test ranks a random affected infant above a random unaffected one. 0.5 is no better than chance, so 0.59 is a poor test.</p></div>
  </div>

  <h3>Oxygen dissociation curve</h3>
  <table class="stack"><thead><tr><th>Shift</th><th>Causes</th></tr></thead><tbody>
   <tr><td>Left (holds oxygen)</td><td>Fetal hemoglobin, alkalosis, low CO₂, hypothermia, low 2,3-DPG, carbon monoxide, methemoglobin</td></tr>
   <tr><td>Right (releases oxygen)</td><td>Acidosis, high CO₂, fever, high 2,3-DPG, adult hemoglobin after transfusion</td></tr></tbody></table>

  <h3>Hemoglobin chains</h3>
  <table class="stack"><thead><tr><th>Hemoglobin</th><th>Chains</th></tr></thead><tbody>
   <tr><td>Embryonic</td><td>Gower 1 ζ₂ε₂ · Gower 2 α₂ε₂ · Portland ζ₂γ₂</td></tr>
   <tr><td>Fetal (F)</td><td>α₂γ₂</td></tr><tr><td>Adult (A, A₂)</td><td>α₂β₂ · α₂δ₂</td></tr>
   <tr><td>Alpha-thalassemia</td><td>Bart's γ₄ (four genes deleted: hydrops) · H β₄ (three deleted)</td></tr></tbody></table>

  <h3>Ventilator pressure-time curve</h3>
  <p>Know how the square pressure wave changes: higher PEEP lifts the baseline; higher PIP raises the plateau; longer inspiratory time widens each breath; a faster rate shortens the gap between breaths. Each of these raises mean airway pressure, which is the area under the curve.</p>`;
}

/* ---------- CPS statements ---------- */
const synth=window.speechSynthesis;const canSay=!!(synth&&window.SpeechSynthesisUtterance);
const AUD=window.NPM_CPS_AUDIO||{};
const canPlay=it=>!!AUD[it[0]]||canSay;const hasAud=Object.keys(AUD).length>0;
const SP={au:null,queue:[],qi:0,parts:[],pi:0,cur:null,paused:false,token:0};
const ORD=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen"];
function speakable(t){return String(t)
  .replace(/(\d+)\+(\d)\b(?=\s*(weeks|to|or|and|,|\)|\.|$))/g,"$1 weeks and $2 days")
  .replace(/µmol\/L\/h/g," micromoles per litre per hour").replace(/µmol\/L/g," micromoles per litre").replace(/mmol\/L/g," millimoles per litre")
  .replace(/µW\/cm²\/nm/g," microwatts per square centimetre per nanometre")
  .replace(/µg\/kg\/h(our)?/g," micrograms per kilo per hour").replace(/µg\/kg\/min/g," micrograms per kilo per minute").replace(/µg\/kg/g," micrograms per kilo").replace(/µg/g," micrograms")
  .replace(/mg\/kg\/min/g," milligrams per kilo per minute").replace(/mg\/kg\/day/g," milligrams per kilo per day").replace(/mg\/kg\/dose/g," milligrams per kilo per dose").replace(/mg\/kg/g," milligrams per kilo")
  .replace(/mL\/kg\/day/g," mils per kilo per day").replace(/mL\/kg\/h/g," mils per kilo per hour").replace(/mL\/kg/g," mils per kilo")
  .replace(/units\/kg/g,"units per kilo").replace(/g\/kg/g," grams per kilo").replace(/g\/L/g," grams per litre").replace(/mg\/L/g," milligrams per litre").replace(/IU\/day/g,"units per day")
  .replace(/× ?10⁹\/L/g,"times ten to the nine per litre").replace(/°C/g," degrees Celsius").replace(/FiO₂/g,"F I O 2").replace(/CO₂/g,"C O 2").replace(/SpO₂|SaO₂/g,"saturation")
  .replace(/≤/g," at most ").replace(/≥/g," at least ").replace(/</g," less than ").replace(/>/g," more than ").replace(/±/g," plus or minus ")
  .replace(/(\d)\s?[–-]\s?(\d)/g,"$1 to $2").replace(/\be\.g\./g,"for example").replace(/\bi\.e\./g,"that is")
  .replace(/\bGA\b/g,"gestational age").replace(/\bPMA\b/g,"postmenstrual age").replace(/\bIM\b/g,"intramuscular").replace(/\bIV\b/g,"intravenous").replace(/\bPO\b/g,"oral")
  .replace(/\bTSB\b/g,"serum bilirubin").replace(/\bTcB\b/g,"transcutaneous bilirubin").replace(/\bDCC\b/g,"deferred cord clamping").replace(/\bHUS\b/g,"head ultrasound")
  .replace(/[()\[\]]/g,", ").replace(/\s+/g," ").trim()}
function epParts(it){const P=[];const add=(t,id)=>{speakable(t).replace(/([.?!:])\s+(?=[A-Z0-9])/g,"$1\u0001").split("\u0001").forEach(x=>{if(x.trim())P.push([x,id])})};
  add("C P S statement. "+it[0]+(it[1]?". "+it[1]:"")+".",null);
  it[2].forEach((p,k)=>add((ORD[k+1]||"Next")+". "+p,"cp-"+k));
  if(it[3]&&it[3].length){add("Often missed.",null);it[3].forEach((p,k)=>add(p,"cf-"+k))}
  add("End of this statement.",null);return P}
const epWords=it=>(it[0]+" "+it[2].join(" ")+" "+(it[3]||[]).join(" ")).split(/\s+/).length;
const enVoices=()=>(synth.getVoices()||[]).filter(v=>v.lang&&/^en([-_]|$)/i.test(v.lang));
const vScore=v=>{const n=v.name||"";let s=0;if(/natural|neural/i.test(n))s+=100;if(/premium|enhanced|siri/i.test(n))s+=80;if(/google/i.test(n))s+=60;if(/online/i.test(n))s+=20;if(/compact|espeak|eloquence|albert|bahh|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|wobble|bad news|good news|superstar|junior|ralph|fred|kathy/i.test(n))s-=200;
  const l=v.lang.replace("_","-");if(l==="en-CA")s+=6;else if(l==="en-GB")s+=4;else if(l==="en-US")s+=5;return s};
function pickVoice(){const vs=enVoices();if(!vs.length)return null;if(st.voice){const v=vs.find(v=>v.name===st.voice);if(v)return v}return vs.slice().sort((a,b)=>vScore(b)-vScore(a))[0]}
function voiceOpts(){const vs=enVoices().slice().sort((a,b)=>vScore(b)-vScore(a));const cur=pickVoice();return vs.map(v=>`<option value="${esc(v.name)}"${cur&&cur.name===v.name?" selected":""}>${esc(v.name.replace(/^Microsoft |^Google /,""))}${vScore(v)>=60?" ★":""}</option>`).join("")||"<option>Default voice</option>"}
function sayMark(id){if(SP.au)return;document.querySelectorAll(".sayon").forEach(e=>e.classList.remove("sayon"));if(!id||!SP.cur)return;
  const e=$(id.replace("-","-"+SP.cur[0]+"-"+SP.cur[1]+"-"));if(e){e.classList.add("sayon");const r=e.getBoundingClientRect();if(r.top<120||r.bottom>innerHeight-40)e.scrollIntoView({block:"center",behavior:"smooth"})}}
function sayUI(){const C=window.NPM_CPS||[];const now=$("cpsnow");if(now){if(SP.cur){const it=C[SP.cur[0]].items[SP.cur[1]];now.textContent=(SP.paused?"Paused: ":"Now playing: ")+it[0]+(SP.queue.length>1?" ("+(SP.qi+1)+" of "+SP.queue.length+")":"")}else now.textContent="Stopped. Pick a statement or press Play all."}
  ["cpspause","cpsnext","cpsstop","cpsback"].forEach(id=>{const b=$(id);if(b)b.disabled=!SP.cur});const pb=$("cpspause");if(pb)pb.textContent=SP.paused?"Resume":"Pause"}
function sayNextPart(tok){if(tok!==SP.token)return;
  if(SP.pi>=SP.parts.length){SP.qi++;if(SP.qi>=SP.queue.length){sayStop();return}sayStart();return}
  const [txt,id]=SP.parts[SP.pi];const u=new SpeechSynthesisUtterance(txt);const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang="en-CA";u.rate=st.rate||1;
  u.onend=()=>{if(tok!==SP.token)return;SP.pi++;sayNextPart(tok)};u.onerror=e=>{if(tok!==SP.token)return;if(e&&(e.error==="interrupted"||e.error==="canceled"))return;SP.pi++;sayNextPart(tok)};
  sayMark(id);try{synth.speak(u)}catch(e){sayStop()}}
function sayStart(){const C=window.NPM_CPS||[];const q=SP.queue[SP.qi];if(!q){sayStop();return}
  SP.cur=q;SP.parts=epParts(C[q[0]].items[q[1]]);SP.pi=0;SP.paused=false;const tok=++SP.token;try{synth&&synth.cancel()}catch(e){}
  const l=$("cpslist");if(l)l.innerHTML=cpsList();const d=$("cd-"+q[0]+"-"+q[1]);if(d){d.open=true;d.scrollIntoView({block:"start",behavior:"smooth"})}
  sayUI();const it=C[q[0]].items[q[1]];if(SP.au){try{SP.au.pause()}catch(e){}SP.au=null}
  if(AUD[it[0]]){const au=new Audio(AUD[it[0]]);SP.au=au;au.playbackRate=st.rate||1;
    const nxt=()=>{if(tok!==SP.token)return;SP.au=null;SP.qi++;if(SP.qi>=SP.queue.length){sayStop();return}sayStart()};
    au.onended=nxt;au.onerror=()=>{if(tok!==SP.token)return;SP.au=null;if(canSay)sayNextPart(tok);else nxt()};
    const pr=au.play();if(pr&&pr.catch)pr.catch(()=>{if(tok!==SP.token)return;SP.au=null;if(canSay)sayNextPart(tok);else sayStop()});return}
  if(!canSay){SP.qi++;if(SP.qi>=SP.queue.length){sayStop();return}sayStart();return}
  setTimeout(()=>sayNextPart(tok),120)}
function sayStop(){SP.token++;SP.cur=null;SP.queue=[];SP.paused=false;if(SP.au){try{SP.au.pause()}catch(e){}SP.au=null}try{synth&&synth.cancel()}catch(e){}const l=$("cpslist");if(l)l.innerHTML=cpsList();sayUI()}
function shownQueue(){const C=window.NPM_CPS||[];const f=st.cpsArea||"all";const q=(st.cpsQ||"").trim().toLowerCase();const out=[];
  C.forEach((g,i)=>{if(f!=="all"&&f!==String(i))return;g.items.forEach((it,ii)=>{if(!q||(it[0]+" "+it[2].join(" ")+" "+(it[3]||[]).join(" ")).toLowerCase().includes(q))out.push([i,ii])})});return out}
if(canSay){try{synth.getVoices();synth.onvoiceschanged=()=>{const v=$("cpsvoice");if(v)v.innerHTML=voiceOpts()}}catch(e){}addEventListener("pagehide",()=>{try{synth.cancel()}catch(e){}})}
document.addEventListener("change",ev=>{if(ev.target.id==="cpsvoice"){st.voice=ev.target.value;save();if(SP.cur&&!SP.paused){const tok=++SP.token;try{synth.cancel()}catch(e){}setTimeout(()=>sayNextPart(tok),120)}return}
  if(ev.target.id==="cpsrate"&&SP.au){st.rate=+ev.target.value;save();SP.au.playbackRate=st.rate;return}
  if(ev.target.id==="cpsrate"){st.rate=+ev.target.value;save();if(SP.cur&&!SP.paused){const tok=++SP.token;try{synth.cancel()}catch(e){}setTimeout(()=>sayNextPart(tok),120)}}});
function cpsList(){
  const C=window.NPM_CPS||[];const f=st.cpsArea||"all";const q=(st.cpsQ||"").trim().toLowerCase();let h="",n=0;
  C.forEach((g,i)=>{if(f!=="all"&&f!==String(i))return;
    const its=g.items.filter(it=>!q||(it[0]+" "+it[2].join(" ")+" "+(it[3]||[]).join(" ")).toLowerCase().includes(q));
    if(!its.length)return;n+=its.length;
    h+=`<h3>${esc(g.area)}</h3>`;
    its.forEach(it=>{const ii=g.items.indexOf(it);const pts=q?it[2].filter(x=>x.toLowerCase().includes(q)):it[2];const show=q&&pts.length?pts:it[2];const on=SP.cur&&SP.cur[0]===i&&SP.cur[1]===ii;
      h+=`<details class="cpsd${on?" playing":""}" id="cd-${i}-${ii}"${q||st.cpsOpen||on?" open":""}><summary>${esc(it[0])}${it[1]?` <span>${esc(it[1])}</span>`:""}</summary>
      ${canPlay(it)?`<div class="row sayrow"><button class="linkbtn" data-d="say" data-g="${i}" data-i="${ii}">${on?"■ Stop":"▶ Listen"}</button><span class="mlab">${AUD[it[0]]?"Recorded episode":"Device voice"} · about ${Math.max(1,Math.round(epWords(it)/150))} min</span></div>`:""}
      <ul>${show.map(x=>`<li id="cp-${i}-${ii}-${it[2].indexOf(x)}">${esc(x)}</li>`).join("")}</ul>${!q&&it[3]&&it[3].length?`<p class="fl">Often missed</p><ul class="flu">${it[3].map((x,k)=>`<li id="cf-${i}-${ii}-${k}">${esc(x)}</li>`).join("")}</ul>`:""}</details>`})});
  return h||`<p class="lead">No statement matches “${esc(st.cpsQ||"")}”.</p>`;
}
function renderCps(){
  const C=window.NPM_CPS||[];const f=st.cpsArea||"all";
  const n=C.reduce((a,g)=>a+g.items.length,0);
  $("v-cps").innerHTML=`<h2 class="t">CPS statements</h2>
  <p class="lead">${n} Canadian Paediatric Society statements, each read in full and condensed to the points most likely to be asked, including table content and the logic of the algorithms. They are summaries in plain words: the original holds the figures, graphs and evidence grades.</p>
  <div class="note"><b>Answer the Canadian way.</b> Where a CPS statement exists, examiners expect its thresholds, doses and wording. Statements are revised often, so check the posting date on cps.ca before the exam.</div>
  <div class="cpsbar"><label for="cpsq">Search the digests</label><input id="cpsq" type="search" placeholder="e.g. vitamin K, fentanyl, 31+6" value="${esc(st.cpsQ||"")}"><button data-d="cpsopen">${st.cpsOpen?"Collapse all":"Expand all"}</button><button class="linkbtn" data-d="go" data-s="cps">Open CPS drill</button></div>
  ${canSay||hasAud?`<div class="player" id="cpsplayer"><div class="pl-t"><b>Podcast</b><span id="cpsnow">${n} episodes, one per statement. ${Object.keys(AUD).length} are recorded with a natural voice; the rest use this device's voice.</span></div>
   <div class="pl-b"><button class="pri" data-d="sayall">▶ Play all shown</button><button data-d="saypause" id="cpspause" ${SP.cur?"":"disabled"}>Pause</button><button data-d="sayback" id="cpsback" ${SP.cur?"":"disabled"} aria-label="Back 15 seconds">−15 s</button><button data-d="saynext" ${SP.cur?"":"disabled"} id="cpsnext">Next</button><button data-d="saystop" ${SP.cur?"":"disabled"} id="cpsstop">Stop</button>
   <label class="mlab" for="cpsrate">Speed</label><select id="cpsrate">${[0.8,1,1.15,1.3,1.5].map(r=>`<option value="${r}"${(st.rate||1)===r?" selected":""}>${r}×</option>`).join("")}</select>
   <label class="mlab" for="cpsvoice">Voice</label><select id="cpsvoice">${voiceOpts()}</select></div>
   <p class="pl-n">The Voice menu applies only to episodes not yet recorded. Voices marked ★ sound the most natural. Microsoft Edge offers the best ones (“Online (Natural)”), so open this page in Edge if the list here has none.</p></div>`:`<div class="note">This browser cannot read text aloud, so the Listen buttons are hidden. Try Chrome, Edge or Safari.</div>`}
  <div class="chips"><button class="chip${f==="all"?" on":""}" data-d="cpsf" data-s="all">All</button>${C.map((g,i)=>`<button class="chip${f===String(i)?" on":""}" data-d="cpsf" data-s="${i}">${esc(g.area)}<small>${g.items.length}</small></button>`).join("")}</div>
  <div id="cpslist">${cpsList()}</div>`;
}
document.addEventListener("input",ev=>{if(ev.target.id==="cpsq"){st.cpsQ=ev.target.value;save();const l=$("cpslist");if(l)l.innerHTML=cpsList()}});

/* ---------- Guide additions ---------- */
function renderGuideMore(){const g=$("guide-more");if(!g)return;
  g.innerHTML=`<h3>Rapid recognition</h3>
  <p class="lead" style="margin-bottom:8px">Short descriptions or images that should trigger a diagnosis and the usual follow-on questions.</p>
  <table class="stack"><thead><tr><th>Prompt</th><th>Think of, then be ready for</th></tr></thead><tbody>
   <tr><td>Jittery, cleft palate, murmur, long QT</td><td>22q11.2 deletion: hypocalcemia from hypoparathyroidism; T cells, echo, microarray; irradiated blood.</td></tr>
   <tr><td>Macroglossia, hypoglycemia, omphalocele</td><td>Beckwith-Wiedemann: 11p15; Wilms tumour and hepatoblastoma; ultrasound and AFP surveillance.</td></tr>
   <tr><td>Puffy hands and feet, neck webbing, girl</td><td>Turner: karyotype, echo for coarctation, renal ultrasound.</td></tr>
   <tr><td>Hypotonia, mother with expressionless face</td><td>Congenital myotonic dystrophy: DMPK CTG expansion, maternal transmission.</td></tr>
   <tr><td>Hypoglycemia, micropenis, absent septum pellucidum</td><td>Septo-optic dysplasia: cortisol, growth hormone, thyroid, sodium, MRI, eyes.</td></tr>
   <tr><td>E. coli sepsis, jaundice, hepatomegaly at day 5–10</td><td>Galactosemia: GALT before transfusion; stop lactose.</td></tr>
   <tr><td>Alkalosis on the gas in a lethargic day-3 infant</td><td>Urea cycle defect: ammonia now.</td></tr>
   <tr><td>Normal work-up, apnea without distress, hypercapnia asleep</td><td>Congenital central hypoventilation: PHOX2B; Hirschsprung, neural crest tumours.</td></tr>
   <tr><td>Fetal heart rate 60–70</td><td>Complete heart block: maternal anti-Ro/La; L-TGA, left isomerism.</td></tr>
   <tr><td>Tall peaked T waves, 23 weeks, day 3</td><td>Non-oliguric hyperkalemia: calcium, insulin with glucose, salbutamol.</td></tr>
   <tr><td>Red-purple nodules after cooling</td><td>Subcutaneous fat necrosis: late hypercalcemia.</td></tr>
   <tr><td>Linear blisters in a girl</td><td>Incontinentia pigmenti: X-linked dominant, IKBKG; eyes, brain, teeth.</td></tr>
   <tr><td>Cardiac rhabdomyomas, pale macules</td><td>Tuberous sclerosis: MRI, EEG, renal ultrasound, eyes.</td></tr>
   <tr><td>Polyhydramnios, polyuria, hypokalemic alkalosis</td><td>Bartter syndrome: high renin and aldosterone.</td></tr>
   <tr><td>Rib fracture in an infant with severe BPD</td><td>Metabolic bone disease: PN, diuretics, steroids, immobility.</td></tr>
  </tbody></table>

  <h3>Drugs: mechanism in one line</h3>
  <table class="stack"><thead><tr><th>Drug</th><th>Mechanism and what to watch</th></tr></thead><tbody>
   <tr><td>Caffeine</td><td>Adenosine A1 and A2A antagonist. Tachycardia, feed intolerance, slower early weight gain.</td></tr>
   <tr><td>Inhaled nitric oxide</td><td>Raises cGMP through guanylate cyclase. Methemoglobin, NO₂, rebound on stopping.</td></tr>
   <tr><td>Milrinone</td><td>PDE-3 inhibitor, raises cAMP. Hypotension; accumulates with renal impairment and cooling.</td></tr>
   <tr><td>Sildenafil</td><td>PDE-5 inhibitor, preserves cGMP. Hypotension.</td></tr>
   <tr><td>Dobutamine · Norepinephrine · Vasopressin</td><td>β1 inotrope · α1 vasoconstrictor · V1 vasoconstrictor that spares the pulmonary bed (hyponatremia).</td></tr>
   <tr><td>Indomethacin, ibuprofen</td><td>Cyclo-oxygenase inhibitors. Oliguria, perforation with steroids, platelet dysfunction.</td></tr>
   <tr><td>Phenobarbital · Midazolam</td><td>GABA-A: longer channel opening · more frequent opening. Respiratory depression, hypotension.</td></tr>
   <tr><td>Levetiracetam · Phenytoin</td><td>Binds synaptic vesicle protein SV2A · blocks voltage-gated sodium channels.</td></tr>
   <tr><td>Morphine, fentanyl · Dexmedetomidine</td><td>Mu-opioid agonists · alpha-2 agonist (bradycardia, little respiratory depression).</td></tr>
   <tr><td>Domperidone</td><td>Peripheral D2 antagonist. Check QTc first.</td></tr>
   <tr><td>Meropenem</td><td>Beta-lactam: blocks cell wall synthesis; time-dependent killing; renal clearance.</td></tr>
  </tbody></table>

  <h3>More must-knows from the topic map</h3>
  <table class="stack"><thead><tr><th>Topic</th><th>Must know</th></tr></thead><tbody>
   <tr><td>Postnatal steroids (CPS 2020)</td><td>No routine dexamethasone. After the first week, consider a short low-dose course (0.15–0.2 mg/kg/day) for infants at high risk of BPD. Prophylactic hydrocortisone works only if started within 48 h at a physiological dose and without indomethacin.</td></tr>
   <tr><td>RSV prevention</td><td>NACI and CPS now favour nirsevimab, a long-acting monoclonal antibody given once, building toward all infants in their first season with high-risk infants first. Provincial programs differ.</td></tr>
   <tr><td>SCID screen</td><td>Low TRECs. False positives: prematurity, 22q11.2, chylothorax, thymectomy. No live vaccines; irradiated CMV-safe blood; transplant.</td></tr>
   <tr><td>Hepatitis C exposure</td><td>About 5% transmission; higher with HIV or high viral load. CPS: HCV RNA at 2–6 months, then serology at 12–18 months if negative. Breastfeeding allowed.</td></tr>
   <tr><td>46,XY with atypical genitalia</td><td>Normal testosterone and DHT: partial androgen insensitivity. Low DHT: 5-alpha-reductase deficiency. Low both with high LH and FSH: gonadal dysgenesis or a synthesis defect.</td></tr>
   <tr><td>Maternal Graves</td><td>TRAb at 20–24 weeks predicts risk. Newborn TSH and free T4 at day 3–5 and 10–14. Methimazole and propranolol.</td></tr>
   <tr><td>Bayley scales</td><td>Five domains: cognitive, language, motor, social-emotional, adaptive. Poor predictor of school-age function.</td></tr>
   <tr><td>Early CP diagnosis</td><td>Term-age MRI, General Movements Assessment and HINE together allow diagnosis before 6 months corrected age.</td></tr>
   <tr><td>Heat loss</td><td>Evaporation, conduction, convection, radiation. Newborns make heat by non-shivering thermogenesis in brown fat.</td></tr>
   <tr><td>Trial reporting</td><td>CONSORT flow: enrolment, allocation, follow-up, analysis. Intention-to-treat keeps the benefit of randomization.</td></tr>
  </tbody></table>`;
}

/* ---------- Drills ---------- */
const sysOf=id=>D.find(d=>d.id===id)||D[0];
const dparts=d=>d.qs.flatMap((q,qi)=>q.p.map((p,pi)=>({k:d.id+"-"+qi+"-"+pi,m:p[1].m})));
const dscore=d=>{let tot=0,got=0,att=0,done=0;dparts(d).forEach(p=>{tot+=p.m;if(st.mk[p.k]!=null){got+=st.mk[p.k];att+=p.m;done++}});return{tot,got,att,done}};
window.npmDrillRow=()=>{let got=0,att=0;D.forEach(d=>{const s=dscore(d);got+=s.got;att+=s.att});
  return["System drills",att?Math.round(100*got/att):0,att?got+" / "+att+" marks attempted":"Not started"]};
function renderDrills(){
  const d=sysOf(st.sys);if(!d){$("v-drills").innerHTML="";return}
  const s=dscore(d);
  let h=`<h2 class="t">System drills</h2><p class="lead">${D.reduce((n,x)=>n+x.qs.length,0)} new short-answer questions across ${D.length} systems, written for this tool and weighted to the topic map. Untimed: answer, open the key, mark yourself.</p>
  <div class="chips" role="tablist">${D.map(x=>{const c=dscore(x);return`<button class="chip${x.id===d.id?" on":""}" data-d="sys" data-s="${x.id}" role="tab" aria-selected="${x.id===d.id}">${esc(x.name)}${c.done?`<small>${Math.round(100*c.got/c.att)}%</small>`:""}</button>`}).join("")}</div>
  <div class="bar-tools"><span class="dsum">${esc(d.name)}: ${s.done?`${s.got}/${s.att} on marked parts (${Math.round(100*s.got/s.att)}%)`:"not yet marked"} · ${s.tot} marks in all</span>
  <button data-d="revall">Show all answers</button><button data-d="reset">Clear this system</button></div>`;
  d.qs.forEach((q,qi)=>{
    h+=`<div class="q"><p class="stem">Q${qi+1}. ${esc(q.s)}</p>`;
    q.p.forEach((p,pi)=>{const k=d.id+"-"+qi+"-"+pi,a=p[1],L="abcde"[pi];
      h+=`<div class="part"><label for="d${k}">${q.p.length>1?L+") ":""}${esc(p[0])} <em>(${a.m} mark${a.m>1?"s":""})</em></label>
      <textarea id="d${k}" data-dk="${k}" placeholder="One answer per line">${esc(st.ans[k]||"")}</textarea>`;
      if(st.rev[k]){
        h+=`<div class="key"><p>${a.any&&a.a.length>a.m?"Any "+(words[a.m]||a.m)+" of:":"Model answer:"}</p><ul>${a.a.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
        <div class="row"><span class="mlab">Your mark:</span>${Array.from({length:a.m+1},(_,v)=>`<button class="mk${st.mk[k]===v?" on":""}" data-d="mark" data-dk="${k}" data-v="${v}" aria-pressed="${st.mk[k]===v}">${v}</button>`).join("")}</div></div>`;
      }else h+=`<div class="row"><button data-d="rev" data-dk="${k}">Show model answer</button></div>`;
      h+=`</div>`});
    h+=`</div>`});
  $("v-drills").innerHTML=h;
}

/* ---------- Exam generator ---------- */
function pools(){const P=D.map(d=>({id:d.id,name:d.name,qs:d.qs}));(window.NPM_EX||[]).forEach((x,i)=>P.push({id:"paper"+(i+1),name:x.title+" (fixed paper)",qs:x.qs.map(q=>({s:q.s,p:q.p}))}));return P}
const gq=ref=>{const p=pools().find(x=>x.id===ref[0]);return p&&p.qs[ref[1]]};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function genBuild(){const G=st.genOpt||{};const n=G.n||16;const P=pools().filter(p=>!(G.off||{})[p.id]);if(!P.length)return null;
  const bag=shuffle(P).map(p=>({id:p.id,idx:shuffle(p.qs.map((_,i)=>i))}));const out=[];let guard=0;
  while(out.length<n&&guard++<5000){let took=false;for(const b of bag){if(out.length>=n)break;if(b.idx.length){out.push([b.id,b.idx.pop()]);took=true}}if(!took)break}
  return{qs:shuffle(out),start:Date.now(),limit:Math.round(out.length*(G.mpq||4.5))*60000,ans:{},mk:{},done:0}}
function genScore(g){let tot=0,got=0,marked=0,parts=0;g.qs.forEach((r,qi)=>{const q=gq(r);if(!q)return;q.p.forEach((p,pi)=>{const k=qi+"-"+pi;tot+=p[1].m;parts++;if(g.mk[k]!=null){got+=g.mk[k];marked++}})});return{tot,got,marked,parts}}
function genClock(){const g=st.gen;if(!g)return"";if(g.done){const u=Math.round((g.done-g.start)/60000);return`Finished<small>${u} min used of ${Math.round(g.limit/60000)}</small>`}
  const left=g.limit-(Date.now()-g.start);if(left<=0)return"0:00<small>Time is up: finish and mark</small>";const m=Math.floor(left/60000),sc=Math.floor(left/1000)%60;return m+":"+String(sc).padStart(2,"0")+"<small>remaining</small>"}
function renderGen(){const P=pools();const G=st.genOpt=st.genOpt||{n:16,mpq:4.5,off:{}};G.off=G.off||{};const g=st.gen;const H=st.genHist||[];
  let h=`<h2 class="t">Generate a practice exam</h2>`;
  if(!g){const avail=P.filter(p=>!G.off[p.id]).reduce((a,p)=>a+p.qs.length,0);
    h+=`<p class="lead">Builds a new timed short-answer paper each time, drawn at random and spread evenly across the systems you tick. Answers stay hidden until you finish, as in the real exam. The pool has ${P.reduce((a,p)=>a+p.qs.length,0)} questions.</p>
    <div class="gform"><fieldset><legend>Number of questions</legend><div class="chips">${[10,16,20,30,40].map(n=>`<button class="chip${G.n===n?" on":""}" data-d="gn" data-v="${n}" aria-pressed="${G.n===n}">${n}</button>`).join("")}</div></fieldset>
    <fieldset><legend>Time allowed</legend><div class="chips">${[[3.5,"Fast: 3.5 min each"],[4.5,"Standard: 4.5 min each"],[6,"Relaxed: 6 min each"]].map(o=>`<button class="chip${G.mpq===o[0]?" on":""}" data-d="gt" data-v="${o[0]}" aria-pressed="${G.mpq===o[0]}">${o[1]}</button>`).join("")}</div></fieldset>
    <fieldset><legend>Draw questions from</legend><div class="row" style="margin:0 0 10px"><button class="linkbtn" data-d="gall">All</button><button class="linkbtn" data-d="gnone">None</button><button class="linkbtn" data-d="gcps">CPS statements only</button></div>
    <div class="gsys">${P.map(p=>`<label><input type="checkbox" data-gs="${p.id}"${G.off[p.id]?"":" checked"}> ${esc(p.name)} <span>${p.qs.length}</span></label>`).join("")}</div></fieldset>
    <div class="bar-tools"><span class="dsum">${Math.min(G.n,avail)} questions · ${Math.round(Math.min(G.n,avail)*G.mpq)} minutes${avail<G.n?` (only ${avail} available in the ticked systems)`:""}</span><button class="pri" data-d="ggo"${avail?"":" disabled"}>Generate and start</button></div></div>`;
    if(H.length)h+=`<h3>Your generated exams</h3><table class="stack"><thead><tr><th>Date</th><th>Paper</th><th>Score</th></tr></thead><tbody>${H.slice().reverse().map(x=>`<tr><td>${esc(x.d)}</td><td>${x.n} questions, ${x.min} min used</td><td>${x.got}/${x.tot} (${x.tot?Math.round(100*x.got/x.tot):0}%)${x.tot&&x.got/x.tot>=.7?" · Pass":""}</td></tr>`).join("")}</tbody></table>`;
  }else{const s=genScore(g);
    h+=`<p class="lead">${g.qs.length} questions · ${s.tot} marks · ${Math.round(g.limit/60000)} minutes. ${g.done?"Each model answer is shown below. Mark yourself against it.":"Give only the number of items asked. Model answers appear when you finish."}</p>
    <div class="bar-tools"><div class="clock" id="gclock">${genClock()}</div><span class="score">${g.done?(s.marked?`Score: ${s.got}/${s.tot} (${Math.round(100*s.got/s.tot)}%) · ${s.got/s.tot>=.7?"Pass":"Below 70%"}${s.marked<s.parts?` · ${s.parts-s.marked} parts unmarked`:""}`:"Now mark each part"):""}</span>
    ${g.done?`<button class="pri" data-d="gsave">Save result and close</button>`:`<button class="pri" data-d="gfin">Finish and mark</button>`}<button data-d="gquit">Discard</button></div>`;
    g.qs.forEach((r,qi)=>{const q=gq(r);if(!q)return;const src=P.find(p=>p.id===r[0]);
      h+=`<div class="q"><p class="stem">Q${qi+1}. ${esc(q.s)}${g.done&&src?` <span class="gsrc">${esc(src.name)}</span>`:""}</p>`;
      q.p.forEach((p,pi)=>{const k=qi+"-"+pi,a=p[1],L="abcde"[pi];
        h+=`<div class="part"><label for="g${k}">${q.p.length>1?L+") ":""}${esc(p[0])} <em>(${a.m} mark${a.m>1?"s":""})</em></label>
        <textarea id="g${k}" data-gk="${k}" placeholder="One answer per line"${g.done?" readonly":""}>${esc(g.ans[k]||"")}</textarea>`;
        if(g.done)h+=`<div class="key"><p>${a.any&&a.a.length>a.m?"Any "+(words[a.m]||a.m)+" of:":"Model answer:"}</p><ul>${a.a.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
          <div class="row"><span class="mlab">Your mark:</span>${Array.from({length:a.m+1},(_,v)=>`<button class="mk${g.mk[k]===v?" on":""}" data-d="gmark" data-gk="${k}" data-v="${v}" aria-pressed="${g.mk[k]===v}">${v}</button>`).join("")}</div></div>`;
        h+=`</div>`});
      h+=`</div>`});
  }
  $("v-gen").innerHTML=h;
}
setInterval(()=>{const c=$("gclock"),v=$("v-gen");if(c&&v&&!v.hidden&&st.gen&&!st.gen.done)c.innerHTML=genClock()},1000);
document.addEventListener("input",ev=>{const t=ev.target;if(t.tagName==="TEXTAREA"&&t.dataset.gk&&st.gen&&!st.gen.done){st.gen.ans[t.dataset.gk]=t.value;save()}});
document.addEventListener("change",ev=>{const t=ev.target;if(t.dataset&&t.dataset.gs){st.genOpt.off[t.dataset.gs]=!t.checked;save();renderGen()}});
function genClick(a,b){const G=st.genOpt;const y=scrollY;
  if(a==="gn"){G.n=+b.dataset.v}else if(a==="gt"){G.mpq=+b.dataset.v}
  else if(a==="gall"){G.off={}}else if(a==="gnone"){pools().forEach(p=>G.off[p.id]=true)}else if(a==="gcps"){pools().forEach(p=>G.off[p.id]=p.id!=="cps")}
  else if(a==="ggo"){const g=genBuild();if(!g)return;st.gen=g;save();renderGen();scrollTo(0,0);return}
  else if(a==="gfin"){if(Date.now()-confirmAt>4000&&Date.now()-st.gen.start<st.gen.limit){confirmAt=Date.now();b.textContent="Click again to finish";return}confirmAt=0;st.gen.done=Date.now();save();renderGen();scrollTo(0,0);return}
  else if(a==="gmark"){st.gen.mk[b.dataset.gk]=+b.dataset.v}
  else if(a==="gquit"){if(Date.now()-confirmAt>4000){confirmAt=Date.now();b.textContent="Click again to discard";return}confirmAt=0;st.gen=null}
  else if(a==="gsave"){const g=st.gen,s=genScore(g);(st.genHist=st.genHist||[]).push({d:new Date(g.start).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}),n:g.qs.length,min:Math.round((g.done-g.start)/60000),got:s.got,tot:s.tot});st.genHist=st.genHist.slice(-20);st.gen=null;save();renderGen();scrollTo(0,0);return}
  save();renderGen();scrollTo(0,y)}

let confirmAt=0;
document.addEventListener("input",ev=>{const t=ev.target;if(t.tagName==="TEXTAREA"&&t.dataset.dk){st.ans[t.dataset.dk]=t.value;save()}});
document.addEventListener("click",ev=>{
  const b=ev.target.closest("button[data-d]");if(!b)return;const a=b.dataset.d;
  if(a[0]==="g"&&a!=="go"){genClick(a,b);return}
  if(a==="go"){st.sys=b.dataset.s;save();location.hash="drills";scrollTo(0,0);return}
  const d=sysOf(st.sys);let keepY=true;
  if(a==="cpsf"){st.cpsArea=b.dataset.s;save();renderCps();sayUI();return}
  if(a==="cpsopen"){st.cpsOpen=!st.cpsOpen;save();renderCps();sayUI();return}
  if(a==="say"){const g=+b.dataset.g,i=+b.dataset.i;if(SP.cur&&SP.cur[0]===g&&SP.cur[1]===i){sayStop();return}SP.queue=[[g,i]];SP.qi=0;sayStart();return}
  if(a==="sayall"){const q=shownQueue();if(!q.length)return;SP.queue=q;SP.qi=0;sayStart();return}
  if(a==="saystop"){sayStop();return}
  if(a==="saynext"){if(!SP.cur)return;SP.qi++;if(SP.qi>=SP.queue.length){sayStop();return}sayStart();return}
  if(a==="sayback"){if(SP.au){try{SP.au.currentTime=Math.max(0,SP.au.currentTime-15)}catch(e){}}return}
  if(a==="saypause"&&SP.au){if(SP.paused){SP.paused=false;SP.au.play()}else{SP.paused=true;SP.au.pause()}sayUI();return}
  if(a==="saypause"){if(!SP.cur)return;if(SP.paused){SP.paused=false;const tok=++SP.token;try{synth.cancel()}catch(e){}sayUI();setTimeout(()=>sayNextPart(tok),120)}else{SP.paused=true;SP.token++;try{synth.cancel()}catch(e){}sayUI()}return}
  if(a==="sys"){st.sys=b.dataset.s;keepY=false}
  else if(a==="rev"){st.rev[b.dataset.dk]=1}
  else if(a==="mark"){st.mk[b.dataset.dk]=+b.dataset.v}
  else if(a==="revall"){dparts(d).forEach(p=>st.rev[p.k]=1)}
  else if(a==="reset"){if(Date.now()-confirmAt>4000){confirmAt=Date.now();b.textContent="Click again to clear";return}
    confirmAt=0;dparts(d).forEach(p=>{delete st.ans[p.k];delete st.mk[p.k];delete st.rev[p.k]})}
  save();const y=scrollY;renderDrills();if(keepY)scrollTo(0,y);
  if(window.npmMeters)window.npmMeters();
});

window.npmMore=h=>{
  if(h==="topics")renderTopics();else if(h==="calc")renderCalc();else if(h==="drills")renderDrills();else if(h==="cps")renderCps();else if(h==="generate")renderGen();
};
renderGuideMore();
})();
