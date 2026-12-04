/* NPM Exam Prep: system drills. Original practice questions; not Royal College items. */
(function(){
const A=(m,a,any=true)=>({m,a,any});
window.NPM_DRILLS=[
{id:"resp",name:"Respiratory",qs:[
{s:"A 37-week infant born by elective caesarean without labour is tachypneic at 1 hour.",p:[
["Describe the main cellular mechanism that clears fetal lung fluid at birth.",A(2,["The epithelium switches from chloride-driven fluid secretion to sodium absorption through apical ENaC channels","Basolateral Na⁺/K⁺-ATPase moves sodium into the interstitium; water follows and is cleared by the pulmonary circulation and lymphatics"],false)],
["List THREE factors that switch this mechanism on.",A(3,["Catecholamine surge of labour","Glucocorticoids (endogenous cortisol or antenatal steroids) upregulating ENaC","Thyroid hormone","Rise in alveolar oxygen tension with air breathing","Lung inflation with the first breaths"])],
["List FOUR risk factors for transient tachypnea of the newborn.",A(4,["Caesarean birth without labour","Late preterm or early term birth","Maternal diabetes","Male sex","Macrosomia","Maternal asthma","Perinatal depression"])]]},
{s:"Caffeine for apnea of prematurity.",p:[
["State its principal molecular mechanism.",A(1,["Non-selective antagonist of adenosine A1 and A2A receptors (phosphodiesterase inhibition only at higher concentrations)"],false)],
["List THREE respiratory effects.",A(3,["Increases central respiratory drive and medullary sensitivity to CO₂","Increases minute ventilation","Improves diaphragmatic contractility and reduces fatigue","Reduces hypoxic ventilatory depression and periodic breathing","Mild bronchodilation"])],
["List FOUR adverse effects.",A(4,["Tachycardia","Feed intolerance or reflux","Jitteriness or irritability","Higher oxygen consumption with slower early weight gain","Diuresis","Seizures in overdose"])]]},
{s:"You are shown a volume-pressure loop from a ventilated infant.",p:[
["Name the x-axis and y-axis, and state what the slope of the line joining end-expiration to end-inspiration represents.",A(3,["x-axis: pressure","y-axis: volume","Slope: dynamic compliance (ΔV ÷ ΔP)"],false)],
["A second loop is flatter and shifted to the right. List FOUR conditions that would explain it.",A(4,["RDS or surfactant deficiency","Pulmonary hypoplasia","Pneumonia","Meconium aspiration","Pulmonary edema or hemorrhage","Pneumothorax","Overdistension (beaking at end-inspiration)"])]]},
{s:"Inhaled nitric oxide in a term infant with PPHN.",p:[
["Describe the mechanism of action.",A(2,["Diffuses into pulmonary vascular smooth muscle and activates soluble guanylate cyclase, raising cGMP and causing relaxation","Selective for the pulmonary bed because it is inactivated by hemoglobin; it reaches only ventilated alveoli, so V/Q matching improves"],false)],
["List THREE adverse effects or risks.",A(3,["Methemoglobinemia","Nitrogen dioxide formation and lung injury","Rebound pulmonary hypertension if stopped abruptly","Platelet inhibition and longer bleeding time","Pulmonary edema if there is left ventricular dysfunction or obstructed pulmonary venous return"])]]},
{s:"A ventilated infant suddenly desaturates and becomes bradycardic.",p:[
["List the FOUR causes covered by the DOPE mnemonic.",A(4,["Displaced tube","Obstructed tube","Pneumothorax","Equipment failure"],false)],
["The infant is on HFOV. Once complications are excluded, PaCO₂ is 80 mmHg. State TWO setting changes that lower CO₂.",A(2,["Increase amplitude (ΔP)","Decrease frequency (Hz)","Optimize MAP if the lung is under- or over-inflated"])]]},
{s:"A term infant cannot be weaned from ventilation. There is no distress, the work-up is normal, and hypoventilation is worst in sleep.",p:[
["Name the diagnosis and the gene.",A(2,["Congenital central hypoventilation syndrome","PHOX2B"],false)],
["List TWO associated conditions.",A(2,["Hirschsprung disease","Neural crest tumours (neuroblastoma, ganglioneuroma)","Autonomic dysregulation (arrhythmia, pupillary and temperature abnormalities)"])]]},
{s:"Postnatal corticosteroids and BPD (CPS 2020).",p:[
["State the dexamethasone approach the CPS says clinicians may consider.",A(2,["A short course of low-dose dexamethasone, 0.15–0.2 mg/kg/day","After the first week, for individual infants at high risk of BPD or with evolving BPD (for example, still ventilator-dependent); not routine"],false)],
["For prophylactic hydrocortisone, state when it is started and the drug it should not be combined with.",A(2,["Within the first 48 hours, at a physiological dose","Indomethacin (risk of spontaneous intestinal perforation)"],false)]]},
{s:"Premedication for non-emergency intubation.",p:[
["List THREE drug classes with one example of each.",A(3,["Vagolytic: atropine","Opioid analgesic: fentanyl (or remifentanil, morphine)","Muscle relaxant: succinylcholine or rocuronium"],false)]]},
{s:"A ventilated infant with a small pneumothorax and suspected bowel obstruction needs fixed-wing transport.",p:[
["Name the TWO gas laws that matter and state what each predicts.",A(2,["Boyle's law: as barometric pressure falls, trapped gas expands (pneumothorax, bowel, cuffs)","Dalton's law: the partial pressure of oxygen falls with altitude, so alveolar PO₂ and saturation drop at the same FiO₂"],false)],
["List THREE steps to take before or during the flight.",A(3,["Drain the pneumothorax before take-off","Gastric tube on free drainage or suction","Increase FiO₂ and monitor saturation closely","Ask for a lower cabin altitude (sea-level pressurization)","Secure the airway and lines before loading"])]]}
]},
{id:"cardio",name:"Cardiology",qs:[
{s:"Vasoactive drugs. For each drug, give the main receptor or target, one hemodynamic effect, one indication and one adverse effect other than hypotension.",p:[
["Dobutamine.",A(4,["Target: β1 (some β2)","Effect: inotropy, higher cardiac output, mild vasodilation","Indication: low output from myocardial dysfunction, e.g. after asphyxia","Adverse: tachycardia or arrhythmia; higher myocardial oxygen demand"],false)],
["Norepinephrine.",A(4,["Target: α1 (with β1)","Effect: vasoconstriction, higher SVR","Indication: vasodilatory or septic shock; PPHN with systemic hypotension","Adverse: peripheral or splanchnic ischemia; tachycardia; raised afterload"],false)],
["Vasopressin.",A(4,["Target: V1 (vascular) and V2 (renal)","Effect: systemic vasoconstriction without raising PVR; water retention","Indication: catecholamine-refractory vasodilatory shock; PPHN or CDH with hypotension","Adverse: hyponatremia; oliguria; skin or gut ischemia"],false)],
["Milrinone.",A(4,["Target: phosphodiesterase-3 inhibitor (raises cAMP)","Effect: inotropy, lusitropy, systemic and pulmonary vasodilation","Indication: PPHN with ventricular dysfunction; low output after cardiac surgery or PDA ligation","Adverse: arrhythmia; accumulates in renal impairment and during cooling"],false)]]},
{s:"An ECG shows a regular narrow-complex tachycardia at 270 beats per minute in a well-perfused 5-day-old.",p:[
["List THREE ECG features that support SVT over sinus tachycardia.",A(3,["Rate usually above 220","Fixed R-R interval with no beat-to-beat variability","P waves absent or retrograde","Abrupt onset and termination"])],
["State the first bedside manoeuvre and the first-line drug with dose.",A(2,["Vagal manoeuvre: ice to the face for 15–20 seconds","Adenosine 0.1 mg/kg by rapid IV push with flush, then 0.2 mg/kg"],false)],
["The infant becomes pulseless-looking and hypotensive. State the treatment.",A(1,["Synchronized cardioversion 0.5–1 J/kg"],false)],
["After conversion the ECG shows pre-excitation. List the THREE ECG features of WPW.",A(3,["Short PR interval","Delta wave","Wide QRS"],false)]]},
{s:"A term infant is cyanosed at 2 hours with SpO₂ 60%, mild tachypnea and a clear chest radiograph.",p:[
["Describe how to do a hyperoxia test and how to read it.",A(3,["Measure a right radial (preductal) PaO₂ in room air, then after 10 minutes of 100% oxygen","PaO₂ above about 250 mmHg makes cyanotic heart disease very unlikely","PaO₂ below 100 mmHg (often below 50–70) points to a fixed right-to-left shunt"],false)],
["PGE₁ is started for suspected TGA but SpO₂ stays at 65%. Name the procedure needed and explain why.",A(2,["Balloon atrial septostomy","The two circulations run in parallel; survival depends on mixing, and atrial mixing is more effective than ductal flow alone"],false)],
["List TWO causes of reverse differential cyanosis.",A(2,["TGA with pulmonary hypertension","TGA with coarctation or interrupted aortic arch"],false)]]},
{s:"A 5-week-old with pulmonary atresia has been on a prostaglandin infusion since birth.",p:[
["List FOUR effects of long-term prostaglandin.",A(4,["Cortical hyperostosis","Gastric outlet obstruction from antral hyperplasia","Fever","Apnea","Hypokalemia or other electrolyte disturbance","Soft tissue edema","Ductal wall fragility"])]]},
{s:"A fetus at 26 weeks has a persistent heart rate of 65 with normal structure on first look.",p:[
["Name the fetal diagnosis and the most likely maternal cause.",A(2,["Complete (third-degree) heart block","Maternal anti-Ro/SSA or anti-La/SSB antibodies (SLE or Sjögren syndrome, often undiagnosed)"],false)],
["List TWO structural heart lesions associated with congenital heart block.",A(2,["Congenitally corrected TGA (L-TGA)","Left atrial isomerism (heterotaxy with polysplenia)","Atrioventricular septal defect"])],
["List FOUR other features of neonatal lupus.",A(4,["Annular or periorbital rash","Thrombocytopenia","Anemia or neutropenia","Hepatitis or cholestasis","Cardiomyopathy or endocardial fibroelastosis"])]]},
{s:"A 3-day-old born at 23 weeks has tall peaked T waves on the monitor.",p:[
["Name the likely cause and one further ECG change as it worsens.",A(2,["Non-oliguric hyperkalemia of the extremely preterm infant","Wide QRS, flattened P waves, long PR, then a sine wave"],false)],
["List THREE treatments and how each one works.",A(3,["Calcium gluconate: stabilizes the myocardial membrane","Insulin with glucose: moves potassium into cells","Salbutamol: moves potassium into cells","Sodium bicarbonate: moves potassium into cells if acidotic","Furosemide: increases renal excretion","Dialysis or exchange transfusion: removes potassium"])]]},
{s:"A preterm infant has a large PDA on echo.",p:[
["List FIVE factors you weigh when deciding whether to treat.",A(5,["Gestational age and postnatal age (chance of spontaneous closure)","Level of respiratory support and whether it is rising","Clinical signs: hypotension, wide pulse pressure, pulmonary hemorrhage","Echo size of the shunt and signs of volume loading","End-organ effects: oliguria, feeding intolerance, acidosis","Contraindications to medical therapy","Previous courses and response"])],
["After surgical ligation the infant fails extubation twice. Give TWO causes and how to confirm each.",A(2,["Left vocal cord paralysis (recurrent laryngeal nerve): flexible laryngoscopy","Diaphragmatic paralysis (phrenic nerve): ultrasound or fluoroscopy of the diaphragm","Chylothorax: chest radiograph and pleural fluid analysis"])]]}
]},
{id:"neuro",name:"Neurology and eye",qs:[
{s:"Amplitude-integrated EEG in a cooled term infant.",p:[
["Name the FIVE background patterns from most to least favourable.",A(5,["Continuous normal voltage","Discontinuous normal voltage","Burst suppression","Continuous low voltage","Flat trace (isoelectric)"],false)],
["State which patterns carry a poor prognosis if they persist, and one favourable feature.",A(2,["Burst suppression, continuous low voltage or flat trace persisting beyond about 48 hours in a cooled infant","Favourable: early return of sleep-wake cycling"],false)]]},
{s:"A term infant has eye deviation, sucking movements and tachycardia at 3 hours of age.",p:[
["List FOUR likely causes at this age.",A(4,["Hypoxic-ischemic encephalopathy","Hypoglycemia","Hypocalcemia or hypomagnesemia","Intracranial hemorrhage","Arterial ischemic stroke","Meningitis or sepsis","Drug withdrawal or local anesthetic toxicity"])],
["List FOUR immediate investigations.",A(4,["Bedside glucose","Electrolytes with calcium and magnesium","Blood gas and lactate","CBC, blood culture and lumbar puncture","aEEG or EEG","Cranial ultrasound, then MRI"])],
["List THREE features that make a paroxysmal movement unlikely to be a seizure.",A(3,["Stops with gentle restraint or repositioning","Provoked by stimulation","No autonomic change (heart rate, saturation, blood pressure)","No eye deviation","No EEG correlate"])]]},
{s:"A 25-week infant has a left grade IV hemorrhage on day 5.",p:[
["Explain the mechanism of the parenchymal lesion.",A(1,["Periventricular hemorrhagic (venous) infarction: the germinal matrix clot obstructs the terminal vein and its medullary tributaries"],false)],
["List THREE clinical signs you may see in the first week.",A(3,["Fall in hematocrit","Bulging fontanelle","Seizures","Apnea or need for more support","Hypotension or metabolic acidosis","Often clinically silent"])],
["List THREE long-term consequences.",A(3,["Contralateral spastic hemiplegia","Post-hemorrhagic ventricular dilatation needing intervention","Porencephalic cyst","Cognitive impairment","Epilepsy","Visual field defect"])]]},
{s:"A 27-week infant, now 3 weeks old, has progressive ventricular dilatation after IVH.",p:[
["List THREE findings that should prompt neurosurgical referral.",A(3,["Ventricular index above the 97th centile and rising (4 mm above it is the traditional threshold; earlier referral uses anterior horn width above 6 mm)","Head circumference growing more than 2 cm a week","Signs of raised pressure: tense fontanelle, splayed sutures, apnea, bradycardia, vomiting"],false)],
["List THREE complications of a ventricular reservoir.",A(3,["Infection (ventriculitis)","Blockage or malfunction","Skin breakdown or CSF leak","Hyponatremia and protein loss with repeated taps","Bleeding"])]]},
{s:"Term-equivalent MRI in a preterm infant.",p:[
["List THREE findings and the outcome each predicts.",A(3,["Moderate-to-severe white matter injury or cystic PVL: cerebral palsy, usually spastic diplegia","Cerebellar hemorrhage: motor, cognitive and social-behavioural impairment","Abnormal or asymmetric myelination of the posterior limb of the internal capsule: hemiplegia","Ventriculomegaly or reduced brain volumes: cognitive impairment"])]]},
{s:"Fetal ultrasound at 21 weeks shows isolated ventriculomegaly of 13 mm.",p:[
["List FOUR further antenatal investigations.",A(4,["Detailed anatomy scan and fetal neurosonography","Fetal MRI","Amniocentesis for microarray","Maternal serology for CMV and toxoplasmosis (with amniotic fluid PCR)","Serial ultrasound for progression","Screen for fetal alloimmune thrombocytopenia if hemorrhage is suspected"])],
["List THREE factors that determine prognosis.",A(3,["Associated anomalies (brain or elsewhere)","Degree of dilatation","Progression","Cause: genetic or infectious"])],
["State the outlook when mild dilatation (10–12 mm) stays isolated.",A(1,["More than 90% have normal neurodevelopment"],false)]]},
{s:"Retinopathy of prematurity.",p:[
["Describe the TWO phases of ROP.",A(2,["Phase 1: relative hyperoxia after birth suppresses VEGF and IGF-1 is low, so retinal vessel growth stops","Phase 2 (from about 32 weeks PMA): the avascular retina becomes hypoxic and VEGF rises, driving neovascularization"],false)],
["State the TWO vessel changes that define plus disease.",A(2,["Venous dilatation","Arteriolar tortuosity of the posterior pole vessels"],false)],
["Explain how laser works, and name one advantage and one concern with anti-VEGF injection.",A(3,["Laser ablates the avascular peripheral retina and so removes the source of VEGF","Advantage: bedside treatment without tissue destruction; less myopia","Concern: reactivation needing long follow-up and retreatment; systemic VEGF suppression; endophthalmitis"],false)]]},
{s:"An infant has cardiac rhabdomyomas on fetal echo and hypopigmented macules at birth.",p:[
["Name the diagnosis and the genes.",A(2,["Tuberous sclerosis complex","TSC1 or TSC2"],false)],
["List THREE screening investigations and what each looks for.",A(3,["Brain MRI: cortical tubers, subependymal nodules, giant cell astrocytoma","EEG: infantile spasms or subclinical seizures","Renal ultrasound: angiomyolipomas and cysts","Eye examination: retinal hamartomas","Echo and ECG: rhabdomyomas and arrhythmia"])]]},
{s:"Antenatal magnesium sulfate.",p:[
["List TWO proposed mechanisms of neuroprotection.",A(2,["NMDA receptor blockade, reducing excitotoxic calcium entry","Stabilizes cerebral blood flow and blood pressure","Anti-inflammatory and antioxidant effects"])]]}
]},
{id:"id",name:"Infection and immunology",qs:[
{s:"Congenital cytomegalovirus.",p:[
["List THREE routes by which CMV reaches the fetus or infant.",A(3,["Transplacental","Intrapartum through cervical secretions","Postnatal through breast milk","Transfusion of blood that is not CMV-safe"])],
["State the most common long-term sequela.",A(1,["Sensorineural hearing loss, which can be progressive or late in onset"],false)],
["State the main adverse effect of valganciclovir and how you monitor for it.",A(2,["Neutropenia","Regular CBC with differential (and liver enzymes)"],false)]]},
{s:"An infant is born to a mother with chronic hepatitis C.",p:[
["List THREE factors that raise the risk of vertical transmission.",A(3,["Detectable or high maternal HCV RNA","HIV co-infection","Prolonged rupture of membranes","Invasive fetal monitoring (scalp electrode or sampling)"])],
["State how and when you confirm or exclude infection in the infant.",A(2,["HCV RNA at 2–6 months (CPS)","If negative, serology at 12–18 months; non-reactive ends follow-up"],false)],
["State your advice on breastfeeding.",A(1,["Breastfeeding is not contraindicated; pause if the nipples are cracked or bleeding"],false)]]},
{s:"The newborn screen flags possible severe combined immunodeficiency.",p:[
["Name the assay.",A(1,["Quantitative PCR for T-cell receptor excision circles (TRECs), which are low or absent"],false)],
["List THREE causes of a false-positive screen.",A(3,["Prematurity","22q11.2 deletion or trisomy 21","Chylothorax or other lymphatic loss","Thymectomy during cardiac surgery","Maternal immunosuppressive drugs"])],
["List FOUR elements of management until definitive treatment.",A(4,["Protective isolation","No live vaccines (rotavirus, BCG)","CMV-safe, irradiated blood products","Hold breast milk until maternal CMV status is known","Prophylaxis against Pneumocystis, with immunoglobulin replacement","Refer for hematopoietic stem cell transplant"])]]},
{s:"A 600 g infant is admitted. Your resident asks about preventing invasive candidiasis.",p:[
["List FOUR risk factors other than prematurity.",A(4,["Central venous catheter","Broad-spectrum antibiotics, especially third-generation cephalosporins","Acid suppression","Postnatal corticosteroids","Parenteral nutrition with lipid","Intubation","Abdominal surgery or NEC"])],
["Name the usual prophylactic agent.",A(1,["Fluconazole"],false)],
["State what you need to know about your unit before starting a prophylaxis program.",A(1,["The unit's baseline rate of invasive candidiasis in this weight group (benefit is clear only when it is high) and local resistance patterns"],false)]]},
{s:"Infection control. State the mode of transmission and the precautions for each.",p:[
["Varicella.",A(1,["Airborne and contact: negative-pressure room, N95, gown and gloves"],false)],
["RSV.",A(1,["Contact and droplet: gown, gloves, mask"],false)],
["MRSA.",A(1,["Contact: gown and gloves, single room or cohort"],false)],
["Congenital rubella.",A(1,["Droplet and contact; contact precautions continue for up to 1 year because of prolonged shedding"],false)]]},
{s:"The 4-year-old sibling of a 27-week infant visited the NICU yesterday and has chickenpox today. The mother has no history of varicella.",p:[
["List FOUR steps to take today.",A(4,["Check maternal varicella IgG urgently","Give varicella-zoster immunoglobulin to the exposed infant (born under 28 weeks, so regardless of maternal status)","Airborne isolation of exposed infants from day 8 to day 21 after exposure (day 28 if immunoglobulin is given)","Identify other exposed infants and staff and check immunity","Exclude the sibling, and the mother if she is non-immune, during the at-risk period","Notify infection control"])]]},
{s:"A mother with no prenatal care arrives in active labour. HIV status is unknown and a rapid test is not available.",p:[
["List THREE things to do immediately.",A(3,["Send urgent maternal HIV serology and treat as presumed exposed","Intrapartum IV zidovudine for the mother; avoid scalp electrodes and prolonged rupture of membranes","Start infant antiretroviral prophylaxis as soon as possible after birth, ideally within 6 hours","Hold breastfeeding until the result is known","Baseline infant HIV PCR and consult infectious diseases"])]]},
{s:"A preterm infant has meningitis with Gram-positive rods.",p:[
["Name the organism.",A(1,["Listeria monocytogenes"],false)],
["List FOUR features of the maternal or perinatal history that fit.",A(4,["Flu-like illness or fever in the mother","Unpasteurized dairy, soft cheese or deli meat","Preterm labour","Stained (brown or green) amniotic fluid in a preterm birth","Chorioamnionitis or placental microabscesses"])],
["State the treatment and the drug class that does not work.",A(2,["Ampicillin with gentamicin","Cephalosporins are ineffective"],false)]]},
{s:"Antimicrobial pharmacodynamics.",p:[
["Give one drug whose efficacy depends on each: peak ÷ MIC, time above MIC, AUC ÷ MIC.",A(3,["Peak ÷ MIC: gentamicin (aminoglycosides)","Time above MIC: ampicillin, cefotaxime, meropenem (beta-lactams)","AUC ÷ MIC: vancomycin"],false)]]}
]},
{id:"gi",name:"GI, surgery and nutrition",qs:[
{s:"A community physician calls about a 38-week infant just born with an undiagnosed gastroschisis.",p:[
["List FIVE steps of stabilization.",A(5,["Place the bowel and lower body in a sterile clear plastic bag; avoid wet gauze alone","Position on the right side with the bowel supported so the mesentery is not kinked","Large-bore gastric tube on drainage","IV access with fluids at about 1.5 times maintenance, plus boluses for poor perfusion","Keep warm","Antibiotics","Avoid prolonged mask ventilation; nil by mouth","Arrange urgent transfer to a surgical centre"])],
["List THREE ways the bowel is injured in gastroschisis.",A(3,["Chemical injury from amniotic fluid exposure","Ischemia from constriction at the defect or a kinked mesentery","Atresia or volvulus","Trauma or drying after birth"])],
["List THREE conditions associated with omphalocele.",A(3,["Beckwith-Wiedemann syndrome","Trisomy 13 or 18","Pentalogy of Cantrell","OEIS complex","Congenital heart disease"])]]},
{s:"A 3-day-old term infant has bilious vomiting.",p:[
["State the diagnosis you must exclude and the investigation of choice.",A(2,["Malrotation with midgut volvulus","Upper GI contrast study (duodenojejunal flexure right of the midline or low; corkscrew duodenum)"],false)],
["List FOUR steps in initial management.",A(4,["Nil by mouth","Gastric decompression","IV fluids and resuscitation","Urgent surgical consultation","Blood gas, lactate, electrolytes, cross-match","Antibiotics if compromised"])]]},
{s:"A 2-day-old has not passed meconium. Contrast enema shows a narrow colon to the transverse colon.",p:[
["List THREE possible diagnoses.",A(3,["Hirschsprung disease (long segment)","Meconium ileus (cystic fibrosis)","Small left colon syndrome (infant of a diabetic mother)","Ileal or colonic atresia","Meconium plug syndrome"])],
["Name the definitive test for Hirschsprung disease and what it shows.",A(2,["Suction rectal biopsy","Absent ganglion cells with hypertrophied acetylcholinesterase-positive nerve fibres (absent calretinin staining)"],false)]]},
{s:"An infant with short bowel after NEC has a conjugated bilirubin of 90 µmol/L on long-term parenteral nutrition.",p:[
["List FOUR changes to parenteral nutrition that help.",A(4,["Reduce soybean lipid to about 1 g/kg/day, or change to a fish-oil-containing lipid","Reduce or remove copper and manganese","Cycle the infusion","Avoid excess glucose and total energy","Advance enteral feeds, even trophic amounts"])],
["Explain why changing the lipid helps.",A(2,["Soybean emulsions are rich in phytosterols and omega-6 fatty acids, which impair bile flow and promote inflammation","Fish oil supplies omega-3 fatty acids and more alpha-tocopherol, with little phytosterol"],false)],
["List FOUR reasons for diarrhea in short bowel syndrome.",A(4,["Reduced absorptive surface","Rapid transit","Bile acid malabsorption after ileal resection","Bacterial overgrowth","Gastric acid hypersecretion","Carbohydrate malabsorption with osmotic load","Loss of the ileocecal valve"])]]},
{s:"Human milk handling.",p:[
["List FOUR effects of Holder pasteurization on donor milk.",A(4,["Destroys bile-salt-stimulated lipase","Reduces secretory IgA","Reduces lactoferrin and lysozyme","Kills white cells","Removes commensal bacteria","Reduces some vitamins and growth factors","Macronutrients and oligosaccharides are largely preserved"])],
["List THREE proven benefits of minimal enteral feeding.",A(3,["Full feeds are reached sooner","Fewer days of parenteral nutrition and central line","Less cholestasis and late-onset sepsis","No increase in NEC"])]]},
{s:"Growth and parenteral nutrition.",p:[
["State target weight gain, length gain and head growth for a growing preterm infant.",A(3,["Weight 15–20 g/kg/day","Length about 1 cm/week","Head circumference about 0.5–1 cm/week"],false)],
["List THREE complications of too much parenteral protein.",A(3,["Raised urea (azotemia)","Metabolic acidosis","Hyperammonemia","Cholestasis"])]]},
{s:"A 3-week-old has conjugated hyperbilirubinemia, a murmur and a broad forehead. The father had a liver transplant in his teens.",p:[
["Name the diagnosis and gene.",A(2,["Alagille syndrome","JAG1 (less often NOTCH2)"],false)],
["List FOUR investigations that support it.",A(4,["Echocardiogram: peripheral pulmonary stenosis","Spine radiograph: butterfly vertebrae","Slit-lamp examination: posterior embryotoxon","Liver biopsy: bile duct paucity","Renal ultrasound","Genetic testing"])]]},
{s:"Follow-up of an infant after CDH repair.",p:[
["List TWO complications in each group: cardiorespiratory, gastrointestinal, musculoskeletal.",A(6,["Cardiorespiratory: pulmonary hypertension; chronic lung disease or recurrent infection","Gastrointestinal: reflux and oral aversion with poor growth; recurrence of the hernia or bowel obstruction","Musculoskeletal: scoliosis; pectus or chest wall deformity"],false)],
["Name ONE other surveillance item.",A(1,["Hearing (sensorineural loss) and neurodevelopment"])]]}
]},
{id:"heme",name:"Hematology and bilirubin",qs:[
{s:"A plethoric 3.2 kg term infant with tachypnea has a venous hematocrit of 0.75.",p:[
["Calculate the volume for partial exchange to reach 0.55. Show your work.",A(2,["Blood volume = 85 mL/kg × 3.2 kg = 272 mL","Volume = 272 × (0.75 − 0.55) ÷ 0.75 = 73 mL (about 23 mL/kg) of normal saline"],false)],
["List FOUR complications of polycythemia in different organ systems.",A(4,["Neurological: lethargy, jitteriness, seizures, stroke","Metabolic: hypoglycemia, hypocalcemia","Gastrointestinal: feed intolerance, NEC","Renal: oliguria, renal vein thrombosis","Hematological: thrombocytopenia, jaundice"])]]},
{s:"A well term infant has a platelet count of 35 × 10⁹/L.",p:[
["List THREE causes from increased destruction and THREE from reduced production.",A(6,["Destruction: fetal and neonatal alloimmune thrombocytopenia","Destruction: maternal immune thrombocytopenia","Destruction: Kasabach-Merritt phenomenon, thrombosis or DIC","Production: thrombocytopenia-absent radius syndrome","Production: congenital amegakaryocytic thrombocytopenia","Production: trisomy 13, 18 or 21; Fanconi anemia; congenital leukemia"],false)]]},
{s:"Red cells and anemia of prematurity.",p:[
["List THREE differences between fetal and adult red cells.",A(3,["Larger (higher MCV)","Shorter lifespan (60–90 days; less in preterm infants)","Hemoglobin F with higher oxygen affinity (binds 2,3-DPG poorly)","Less deformable membrane; different enzyme profile (lower methemoglobin reductase)"])],
["List FOUR reasons preterm infants become anemic.",A(4,["Blunted erythropoietin response to anemia","Short red cell lifespan","Blood sampling losses","Rapid growth with hemodilution","Low iron stores"])],
["List THREE ways to reduce transfusion.",A(3,["Deferred cord clamping","Limit sampling: micro-samples, point-of-care testing, cord blood for admission tests","Restrictive transfusion thresholds","Iron supplementation"])]]},
{s:"Phototherapy.",p:[
["Explain how it lowers bilirubin.",A(3,["Blue-green light (about 460–490 nm) is absorbed by bilirubin in the skin","Structural isomerization to lumirubin (irreversible; the main route) and configurational isomerization (reversible)","The isomers are water-soluble and are excreted in bile and urine without conjugation"],false)]]},
{s:"A 12-hour-old has a boggy swelling crossing the sagittal suture to the nape after a vacuum delivery. The mother takes phenytoin.",p:[
["Name the diagnosis and TWO risk factors in this case.",A(3,["Subgaleal hemorrhage","Vacuum extraction","Early vitamin K deficiency from maternal phenytoin"],false)],
["List THREE things to monitor.",A(3,["Heart rate, perfusion and blood pressure for hypovolemic shock","Serial head circumference","Hemoglobin or hematocrit and coagulation","Lactate and blood gas"])],
["State the CPS oral vitamin K schedule for parents who decline the injection.",A(1,["2 mg orally at the first feed, repeated at 2–4 weeks and 6–8 weeks"],false)]]},
{s:"A mother is an obligate carrier of hemophilia A and declines antenatal testing. The fetus is male.",p:[
["Name the deficient factor and its pathway.",A(2,["Factor VIII","Intrinsic pathway (prolonged aPTT)"],false)],
["List FIVE recommendations for delivery and early care.",A(5,["Deliver where hematology support and factor concentrate are available","Avoid vacuum and forceps","Avoid scalp electrodes and fetal scalp sampling","Send cord blood for factor VIII","No IM injections until the result is known: give vitamin K orally or subcutaneously with pressure","Defer circumcision until the result is known","Cranial ultrasound if delivery was traumatic or the infant is symptomatic"])]]},
{s:"A newborn has purple-blue papules, hepatosplenomegaly and thrombocytopenia.",p:[
["State what the skin lesions represent.",A(1,["Dermal extramedullary hematopoiesis (blueberry muffin rash)"],false)],
["List FOUR causes.",A(4,["Congenital rubella","Congenital CMV","Severe hemolytic disease","Congenital leukemia","Metastatic neuroblastoma","Langerhans cell histiocytosis","Twin-twin transfusion"])]]},
{s:"An infant has an IVC thrombus around a umbilical venous catheter.",p:[
["List FOUR reasons newborns are prone to thrombosis.",A(4,["Low antithrombin","Low protein C and protein S","Reduced fibrinolysis (low plasminogen)","High hematocrit and viscosity","Central catheters","Sepsis, dehydration, asphyxia or maternal diabetes"])]]}
]},
{id:"endo",name:"Endocrine",qs:[
{s:"A 4-day-old term infant has a glucose of 2.1 mmol/L despite feeds.",p:[
["List FIVE tests in the critical sample other than insulin, and what an abnormal result suggests.",A(5,["Beta-hydroxybutyrate: low in hyperinsulinism and fatty acid oxidation defects","Free fatty acids: low in hyperinsulinism, high in oxidation defects","Cortisol: low in adrenal insufficiency or hypopituitarism","Growth hormone: low in hypopituitarism","Lactate: high in glycogen storage disease type I and gluconeogenic defects","Ammonia: high in HI/HA syndrome and organic acidemias","Acylcarnitine profile: fatty acid oxidation defects","Urine organic acids and ketones"])],
["List THREE findings that support hyperinsulinism.",A(3,["Detectable insulin (or C-peptide) during hypoglycemia","Suppressed ketones and free fatty acids","Glucose infusion rate above 8–10 mg/kg/min","Glucose rises by more than 1.7 mmol/L after glucagon"])]]},
{s:"A 4 kg infant of a diabetic mother is on D15W at 15 mL/h.",p:[
["Calculate the glucose infusion rate.",A(2,["GIR = (% dextrose × mL/h) ÷ (6 × kg) = (15 × 15) ÷ (6 × 4)","= 9.4 mg/kg/min"],false)],
["State the normal hepatic glucose production of a term newborn.",A(1,["4–6 mg/kg/min"],false)]]},
{s:"A mother had radioiodine ablation for Graves disease three years ago and is now 22 weeks pregnant.",p:[
["Name the maternal test that best predicts neonatal risk and when to measure it.",A(2,["TSH receptor antibody (TRAb)","In the second trimester (about 20–24 weeks), repeated in the third if raised"],false)],
["List THREE fetal signs of thyrotoxicosis.",A(3,["Tachycardia above 160","Goitre","Growth restriction","Advanced bone age","Hydrops or heart failure"])],
["List TWO tests in the newborn and TWO drug classes used for treatment.",A(4,["TRAb on cord or early blood","TSH and free T4 at day 3–5 and again at day 10–14","Antithyroid drug: methimazole","Beta-blocker: propranolol"],false)]]},
{s:"A newborn has a bifid scrotum, micropenis and penoscrotal hypospadias. Karyotype is 46,XY and testes are seen on ultrasound.",p:[
["State TWO things to tell the parents at the first meeting.",A(2,["Sex assignment will wait for tests: use neutral language, and delay naming and registration","A specialist team will assess quickly; the first priority is to exclude adrenal insufficiency"],false)],
["Name the likely diagnosis for each: normal testosterone and DHT; normal testosterone with low DHT; low testosterone and DHT with high LH and FSH.",A(3,["Partial androgen insensitivity","5-alpha-reductase deficiency","Gonadal dysgenesis or a testosterone biosynthesis defect"],false)],
["List FOUR things to look for on examination of any infant with atypical genitalia.",A(4,["Palpable gonads","Stretched phallic length","Position of the urethral opening","Labioscrotal fusion and rugosity","Hyperpigmentation","Hydration and blood pressure","Midline defects or dysmorphism"])]]},
{s:"Newborn thyroid screening.",p:[
["List THREE advantages of a primary T4 screen over a primary TSH screen.",A(3,["Detects central (secondary or tertiary) hypothyroidism","Detects infants with delayed TSH rise, such as preterm infants","Detects thyroxine-binding globulin deficiency","Detects hyperthyroxinemia"])],
["List THREE reasons for transient hypothyroxinemia in preterm infants.",A(3,["Immature hypothalamic-pituitary-thyroid axis","Loss of maternal T4","Illness (non-thyroidal illness syndrome)","Drugs: dopamine, steroids","Iodine deficiency or excess (topical iodine, contrast)"])]]},
{s:"A term infant has hypoglycemia, micropenis and roving eye movements. Ultrasound shows an absent septum pellucidum.",p:[
["Name the diagnosis.",A(1,["Septo-optic dysplasia"],false)],
["List FOUR investigations.",A(4,["Cortisol and growth hormone during hypoglycemia","TSH and free T4","Sodium, and urine and serum osmolality for diabetes insipidus","Brain MRI","Ophthalmology for optic nerve hypoplasia"])]]},
{s:"Calcium.",p:[
["List FIVE causes of hypocalcemia in the first three days.",A(5,["Prematurity","Infant of a diabetic mother","Perinatal asphyxia","Growth restriction","Maternal hyperparathyroidism","Hypomagnesemia","22q11.2 deletion (hypoparathyroidism)"])]]}
]},
{id:"renal",name:"Renal and fluids",qs:[
{s:"A 5-day-old exclusively breastfed infant is lethargic and jaundiced with 15% weight loss. Sodium is 165 mmol/L. Weight is 2.4 kg.",p:[
["State what you give first if perfusion is poor.",A(1,["Normal saline 10–20 mL/kg"],false)],
["Calculate the free water deficit, taking a target of 145 mmol/L.",A(2,["Deficit = 0.6 × weight × (current Na ÷ target Na − 1) = 0.6 × 2.4 × (165 ÷ 145 − 1)","= about 0.2 L (200 mL)"],false)],
["State how fast to correct and THREE complications of going faster.",A(4,["Lower sodium by no more than 0.5 mmol/L per hour (10–12 mmol/L per day), over 48–72 hours","Cerebral edema","Seizures","Brain herniation or death"],false)]]},
{s:"An infant with meningitis is anuric and seizing. Sodium is 115 mmol/L.",p:[
["State the likely cause of the hyponatremia.",A(1,["Water retention from SIADH (dilutional hyponatremia)"],false)],
["State what to give to stop the seizure, with dose.",A(1,["3% sodium chloride 2–5 mL/kg IV over 10–15 minutes, repeated until the seizure stops (aim to raise sodium by about 5 mmol/L)"],false)],
["List THREE causes of spuriously low sodium.",A(3,["Hyperglycemia","Hyperlipidemia","Hyperproteinemia","Sample contaminated by hypotonic infusion fluid"])]]},
{s:"Renal ultrasound in a 6-week-old former 25-week infant shows echogenic kidneys.",p:[
["List THREE NICU drugs that promote nephrocalcinosis.",A(3,["Furosemide","Dexamethasone or other corticosteroids","Methylxanthines","Excess vitamin D or calcium supplementation"])],
["List THREE other causes of echogenic kidneys.",A(3,["Autosomal recessive polycystic kidney disease","Renal dysplasia or obstructive uropathy","Renal vein thrombosis","Acute tubular or cortical necrosis","Congenital nephrotic syndrome","Congenital CMV or candidiasis"])]]},
{s:"Renal function in preterm infants.",p:[
["List FOUR ways the kidney at 28 weeks differs from the term kidney.",A(4,["Lower GFR","Nephrogenesis incomplete until 34–36 weeks","Higher fractional excretion of sodium","Poor concentrating ability","Lower bicarbonate threshold","Glycosuria at lower glucose levels"])],
["List THREE reasons serum creatinine is unreliable in the first week.",A(3,["Reflects maternal creatinine for the first 48–72 hours","Creatinine is reabsorbed across leaky immature tubules","Low muscle mass","Assay interference from bilirubin"])]]},
{s:"A male fetus has bilateral hydroureteronephrosis and a thick-walled bladder.",p:[
["List THREE antenatal markers of fetal renal function.",A(3,["Amniotic fluid volume","Renal echogenicity and cortical cysts","Fetal urine sodium, chloride, osmolality or beta-2-microglobulin"],false)],
["State the main complication to expect in the 48 hours after bladder drainage.",A(1,["Post-obstructive diuresis with sodium, potassium and bicarbonate losses"],false)],
["List FOUR long-term complications other than renal failure.",A(4,["Bladder dysfunction (valve bladder) and incontinence","Vesicoureteric reflux","Recurrent urinary tract infection","Polyuria from a concentrating defect","Hypertension","Poor growth","Pulmonary hypoplasia if oligohydramnios was severe"])]]},
{s:"Antenatal ultrasound showed unilateral renal pelvis dilatation of 12 mm with normal fluid.",p:[
["List THREE possible causes.",A(3,["Transient or physiological dilatation","Pelviureteric junction obstruction","Vesicoureteric reflux","Vesicoureteric junction obstruction or megaureter","Duplex system with ureterocele"])],
["State the first postnatal investigation and its timing.",A(2,["Renal and bladder ultrasound","After 48–72 hours (earlier scans underestimate because of low urine flow), repeated at 4–6 weeks"],false)]]},
{s:"A preterm infant born after polyhydramnios has polyuria, poor growth and a hypokalemic, hypochloremic metabolic alkalosis.",p:[
["Name the diagnosis.",A(1,["Bartter syndrome"],false)],
["List TWO blood tests that support it and the initial management.",A(3,["High renin","High aldosterone","Replace fluid, sodium chloride and potassium; indomethacin once stable"],false)]]},
{s:"A 24-week infant is 15% below birth weight on day 3.",p:[
["List THREE ways to reduce insensible water loss.",A(3,["Humidified incubator (70–80% or more)","Plastic bag or wrap from birth","Double-walled incubator instead of a radiant warmer","Humidified, warmed respiratory gases","Minimal handling and intact skin care"])]]}
]},
{id:"gen",name:"Genetics and metabolic",qs:[
{s:"A dysmorphic newborn with a cleft palate and murmur is jittery with stridor. The ECG shows a long QT.",p:[
["Name the electrolyte problem and its mechanism.",A(2,["Hypocalcemia","Hypoparathyroidism from parathyroid hypoplasia (22q11.2 deletion; third and fourth pharyngeal pouches)"],false)],
["List FIVE further investigations.",A(5,["Parathyroid hormone","Phosphate and magnesium","Lymphocyte subsets (T-cell count)","Echocardiogram","Chromosomal microarray (or FISH for 22q11.2)","Renal ultrasound","Irradiated blood products until immune status is known"])],
["List THREE cardiac lesions typical of this deletion.",A(3,["Interrupted aortic arch type B","Truncus arteriosus","Tetralogy of Fallot","Ventricular septal defect or right aortic arch"])]]},
{s:"A girl has puffy hands and feet, a low posterior hairline and redundant neck skin. Growth is normal.",p:[
["Name the diagnosis and karyotype.",A(2,["Turner syndrome","45,X (or mosaic)"],false)],
["List FOUR investigations.",A(4,["Karyotype","Echocardiogram (coarctation, bicuspid aortic valve)","Four-limb blood pressure","Renal ultrasound (horseshoe kidney)","Hearing assessment"])],
["State the recurrence risk.",A(1,["Sporadic: not meaningfully increased"],false)]]},
{s:"A 3-day-old formula-fed boy is lethargic and tachypneic. Gas: pH 7.53, PCO₂ 27 mmHg, bicarbonate 23 mmol/L. Glucose is normal.",p:[
["Name the most likely group of disorders and the single most useful test.",A(2,["Urea cycle defect (respiratory alkalosis from hyperammonemia; OTC deficiency in a boy)","Plasma ammonia"],false)],
["For hyperammonemia, name one disorder with each pattern: acidosis with ketosis; acidosis without ketosis; no acidosis.",A(3,["Acidosis with ketosis: organic acidemia (propionic or methylmalonic)","Acidosis without ketosis: fatty acid oxidation defect","No acidosis: urea cycle defect (or transient hyperammonemia of the newborn)"],false)],
["An infant dies of a suspected metabolic disorder at night. List FOUR samples to collect.",A(4,["Blood: plasma and dried blood spot (frozen)","Urine (frozen)","Skin biopsy for fibroblast culture","Blood in EDTA for DNA","Liver and muscle biopsy within hours if consent is given","CSF or bile"])]]},
{s:"Imprinting and uniparental disomy.",p:[
["List THREE conditions that can be caused by uniparental disomy.",A(3,["Prader-Willi syndrome (maternal UPD 15)","Angelman syndrome (paternal UPD 15)","Beckwith-Wiedemann syndrome (paternal UPD 11p15)","Silver-Russell syndrome (maternal UPD 7)","Transient neonatal diabetes (paternal UPD 6)"])],
["A hypotonic newborn has poor suck and undescended testes after a pregnancy with reduced movements. Name the diagnosis and the first-line test.",A(2,["Prader-Willi syndrome","DNA methylation analysis of 15q11–q13"],false)],
["An infant with macroglossia and hypoglycemia has Beckwith-Wiedemann syndrome. Name TWO tumours and the screening plan.",A(3,["Wilms tumour","Hepatoblastoma","Abdominal ultrasound every 3 months to age 7–8, with alpha-fetoprotein every 3 months to age 4"],false)]]},
{s:"A newborn has short proximal limbs, a large head with frontal bossing and trident hands.",p:[
["Name the diagnosis, gene and inheritance.",A(3,["Achondroplasia","FGFR3","Autosomal dominant; about 80% are new mutations"],false)],
["List TWO serious complications in the first year and TWO investigations to look for them.",A(4,["Cervicomedullary compression at the foramen magnum, with central apnea or sudden death","Hydrocephalus or obstructive sleep apnea","Imaging of the craniocervical junction (MRI)","Polysomnography"],false)]]},
{s:"A newborn is profoundly hypotonic with a tented upper lip and needs ventilation. The mother has a flat facial expression and cannot release her grip.",p:[
["Name the diagnosis, the mutation and the usual parent of origin.",A(3,["Congenital myotonic dystrophy (type 1)","CTG repeat expansion in DMPK","Maternal, with anticipation"],false)],
["A father with myotonic dystrophy asks about risk to his son. State it.",A(1,["50% chance of inheriting the expansion, but the severe congenital form is rare with paternal transmission"],false)]]},
{s:"A resident asks about cell-free DNA screening (NIPT) and microarray.",p:[
["State the source of the fetal fraction.",A(1,["Cell-free DNA shed from placental trophoblast into maternal plasma"],false)],
["List the conditions it screens for reliably, and TWO advantages.",A(3,["Trisomy 21, 18 and 13, and sex chromosome aneuploidy","High detection with a low false-positive rate, so fewer invasive tests","Available from 9–10 weeks with no risk of miscarriage (still a screening test: confirm positives)"],false)],
["State what a chromosomal microarray detects and TWO things it misses.",A(3,["Copy number gains and losses across the genome (microdeletions and duplications)","Misses balanced rearrangements","Misses single-gene sequence variants and low-level mosaicism"],false)]]},
{s:"A 6-day-old has jaundice, hepatomegaly and E. coli sepsis.",p:[
["Name the diagnosis, the confirmatory test and the immediate dietary step.",A(3,["Classic galactosemia","Reduced red cell GALT activity (before any transfusion) or GALT gene testing","Stop lactose: change to a soy or elemental formula"],false)],
["Name TWO newborn screening tests that are invalid after a red cell transfusion.",A(2,["Hemoglobinopathy screen","Galactosemia (GALT enzyme) screen"],false)]]}
]},
{id:"mfm",name:"Maternal-fetal medicine",qs:[
{s:"Amniotic fluid.",p:[
["List TWO main sources and TWO main routes of removal.",A(4,["Source: fetal urine","Source: fetal lung fluid","Removal: fetal swallowing","Removal: intramembranous absorption into fetal vessels on the placental surface"],false)],
["List FIVE causes of polyhydramnios from different categories.",A(5,["Maternal: diabetes","Gastrointestinal: esophageal or duodenal atresia","Neurological: anencephaly or impaired swallowing (myotonic dystrophy)","Thoracic: CDH or CPAM","High output: fetal anemia, TTTS recipient, sacrococcygeal teratoma","Genetic: trisomy 18 or 21","Renal: Bartter syndrome"])]]},
{s:"Antenatal screening.",p:[
["List FIVE causes of a raised maternal serum AFP.",A(5,["Open neural tube defect","Abdominal wall defect","Multiple pregnancy","Wrong dates (more advanced gestation)","Fetal demise","Congenital nephrotic syndrome","Placental bleeding or abruption","Sacrococcygeal teratoma or skin defects"])],
["List FOUR causes of an increased nuchal translucency.",A(4,["Trisomy 21, 18 or 13","Turner syndrome","Congenital heart disease","Noonan syndrome and other RASopathies","Skeletal dysplasia","Diaphragmatic hernia","Parvovirus infection"])],
["List FOUR causes of echogenic fetal bowel.",A(4,["Normal variant","Cystic fibrosis","Trisomy 21","Congenital CMV","Swallowed blood after intra-amniotic bleeding","Growth restriction with bowel ischemia","Bowel obstruction or atresia"])]]},
{s:"Fetal surveillance.",p:[
["List the FIVE components of the biophysical profile.",A(5,["Fetal breathing movements","Gross body movements","Tone","Amniotic fluid volume","Non-stress test"],false)],
["List FOUR things other than fetal compromise that lower the score.",A(4,["Fetal sleep state","Early gestation","Maternal sedatives, opioids or magnesium sulfate","Recent antenatal corticosteroids","Ruptured membranes","Fetal neuromuscular disease or anomaly"])]]},
{s:"A monochorionic diamniotic pregnancy.",p:[
["List FOUR ultrasound features of twin-twin transfusion syndrome in order of severity.",A(4,["Oligohydramnios in the donor (pocket under 2 cm) with polyhydramnios in the recipient (over 8 cm)","Donor bladder not seen","Abnormal Dopplers (absent or reversed umbilical artery end-diastolic flow, abnormal ductus venosus)","Hydrops"],false)],
["One twin dies in utero. Explain how the survivor is injured.",A(1,["Acute blood loss from the survivor into the low-resistance circulation of the dead twin through placental anastomoses, causing hypotension and ischemic injury (brain, kidney)"],false)]]},
{s:"Maternal conditions and drugs.",p:[
["List FOUR congenital anomalies associated with maternal obesity.",A(4,["Neural tube defects","Congenital heart disease","Orofacial clefts","Anorectal atresia","Limb reduction defects","Hydrocephalus"])],
["List FOUR fetal or neonatal effects of ACE inhibitors in later pregnancy.",A(4,["Oligohydramnios","Renal tubular dysgenesis with anuria","Skull ossification defects (hypocalvaria)","Pulmonary hypoplasia","Limb contractures","Hypotension","Growth restriction"])],
["List TWO neonatal effects of maternal labetalol.",A(2,["Hypoglycemia","Bradycardia","Hypotension"])]]},
{s:"A mother has myasthenia gravis.",p:[
["State when neonatal signs appear and how long to observe.",A(2,["Within hours to 3 days","Observe for at least 48–72 hours"],false)],
["List FOUR clinical features.",A(4,["Weak cry","Poor suck and swallow","Generalized hypotonia","Facial weakness or ptosis","Respiratory insufficiency"])],
["Name the diagnostic test and TWO treatments.",A(3,["Improvement with a test dose of neostigmine (with acetylcholine receptor antibodies)","Anticholinesterase before feeds (neostigmine or pyridostigmine)","IVIG or exchange transfusion if severe; supportive ventilation and tube feeding"],false)]]},
{s:"Antenatal corticosteroids.",p:[
["List TWO concerns with repeated courses.",A(2,["Lower birth weight and head circumference","Possible later neurodevelopmental or behavioural effects","Suppression of the hypothalamic-pituitary-adrenal axis"])],
["Define hydrops fetalis.",A(1,["Abnormal fluid in two or more fetal compartments: ascites, pleural effusion, pericardial effusion, skin edema"],false)]]},
{s:"A mother took paroxetine throughout pregnancy. The fetal echo was normal.",p:[
["List FOUR features of poor neonatal adaptation.",A(4,["Jitteriness or tremor","Irritability or abnormal cry","Tachypnea or respiratory distress","Feeding difficulty","Sleep disturbance","Tone changes","Hypoglycemia or temperature instability"])],
["State the surveillance you recommend and one rare serious association.",A(2,["CPS 2021: no specific monitoring and routine discharge planning; symptoms are usually mild and settle within days to 2 weeks; breastfeeding is encouraged","Persistent pulmonary hypertension of the newborn (absolute risk is low)"],false)]]}
]},
{id:"dev",name:"Development and follow-up",qs:[
{s:"The Bayley Scales of Infant and Toddler Development.",p:[
["List the FIVE domains.",A(5,["Cognitive","Language (receptive and expressive)","Motor (fine and gross)","Social-emotional","Adaptive behaviour"],false)],
["List THREE strengths and THREE limitations.",A(6,["Strength: standardized and norm-referenced","Strength: widely used, so studies and centres can be compared","Strength: separate cognitive, language and motor scores","Limitation: weak prediction of school-age cognition","Limitation: newer editions give higher scores and under-identify delay","Limitation: needs a trained examiner and time; affected by language, culture and the child's state on the day"],false)]]},
{s:"Trials commonly report neurodevelopment at 18–24 months corrected age.",p:[
["List TWO advantages and TWO disadvantages of this time point.",A(4,["Advantage: major impairments (cerebral palsy, blindness, deafness, severe delay) can be identified reliably","Advantage: less loss to follow-up and lower cost; results arrive sooner","Disadvantage: poor prediction of later cognition and school performance","Disadvantage: misses later-emerging problems such as coordination disorder, ADHD, learning and behaviour difficulties"],false)]]},
{s:"A former 28-week infant with BPD has stiff legs and ankle clonus at 4 months corrected age.",p:[
["Give TWO explanations.",A(2,["Transient dystonia of prematurity","Evolving spastic cerebral palsy (for example from periventricular leukomalacia)"],false)],
["Define cerebral palsy in THREE parts.",A(3,["A group of permanent disorders of movement and posture","Causing activity limitation","Due to a non-progressive disturbance in the developing fetal or infant brain"],false)],
["List THREE ways to prevent or treat reduced range of movement.",A(3,["Physiotherapy with stretching and positioning","Orthoses, splints or serial casting","Botulinum toxin injection","Oral or intrathecal baclofen","Orthopedic surgery or selective dorsal rhizotomy"])],
["Name THREE tools that allow early diagnosis of cerebral palsy.",A(3,["Term-equivalent MRI","General Movements Assessment (absent fidgety movements at 3 months)","Hammersmith Infant Neurological Examination"],false)]]},
{s:"Late preterm birth.",p:[
["List FOUR long-term problems that are more common than in term-born children.",A(4,["Cerebral palsy","Developmental and speech delay","Lower school achievement and more special education support","ADHD and behavioural problems","Asthma and reduced lung function"])],
["List THREE long-term respiratory consequences of extreme prematurity other than infections.",A(3,["Airflow obstruction and asthma-like symptoms","Reduced exercise capacity","Pulmonary hypertension","Early decline towards chronic obstructive disease in adult life"])]]},
{s:"A former 26-week infant is seen at 12 months corrected age.",p:[
["List FOUR early warning signs of autism spectrum disorder.",A(4,["Limited eye contact or social smiling","No response to name","No babbling or gestures (pointing, waving) by 12 months","Little joint attention or sharing of interest","Repetitive movements or unusual sensory responses","Loss of skills"])],
["Name a screening tool and the age range it is used.",A(1,["M-CHAT-R/F at 16–30 months"],false)]]},
{s:"Developmental coordination disorder.",p:[
["Define it.",A(2,["Motor coordination well below that expected for age, interfering with daily living or school","Onset in early development and not explained by intellectual disability, visual impairment or a neurological condition such as cerebral palsy"],false)],
["Name the most common comorbidity and THREE everyday difficulties.",A(4,["ADHD","Handwriting","Dressing: buttons, zips, shoelaces","Ball skills, sport and playground activities (with low self-esteem)"],false)]]},
{s:"A mother is worried about her 4-month-old's flat head.",p:[
["List THREE findings that separate positional plagiocephaly from lambdoid synostosis.",A(3,["Positional: parallelogram head; lambdoid synostosis: trapezoid head","Positional: ear on the flat side is pushed forward; synostosis: ear pulled back and down","Positional: forehead bossing on the same side; synostosis: bossing on the opposite parietal side, with a ridge over the suture and a mastoid bulge"],false)],
["List TWO associations and TWO treatments for positional plagiocephaly.",A(4,["Congenital muscular torticollis","Prematurity or prolonged supine positioning","Repositioning and supervised tummy time, with physiotherapy for torticollis","Helmet for severe cases at 4–12 months"],false)],
["List the single-suture synostoses from most to least common.",A(4,["Sagittal","Coronal","Metopic","Lambdoid"],false)]]},
{s:"A newborn's arm lies adducted and internally rotated with the forearm pronated after shoulder dystocia.",p:[
["Name the nerve roots and TWO associated injuries.",A(3,["C5 and C6 (with or without C7)","Clavicle or humerus fracture","Phrenic nerve palsy; Horner syndrome if lower roots are involved"],false)],
["State the prognosis and when to refer.",A(2,["Most recover fully within weeks to months","Refer to a brachial plexus clinic if recovery is incomplete by 1 month; no biceps function by 3 months suggests the need for surgery"],false)]]}
]},
{id:"skin",name:"Dermatology and MSK",qs:[
{s:"Benign pustular rashes of the newborn.",p:[
["A term infant has pustules at birth that rupture easily. Describe how transient neonatal pustular melanosis evolves and what a smear shows.",A(3,["Pustules without surrounding redness, present at birth","They rupture to leave a collarette of scale, then pigmented macules that fade over weeks to months","Smear: neutrophils"],false)],
["State THREE ways erythema toxicum differs.",A(3,["Onset at 24–72 hours, not at birth","Red blotches with a central papule or pustule; spares palms and soles","Smear: eosinophils"],false)]]},
{s:"A newborn is encased in a shiny, tight membrane with ectropion.",p:[
["Name the presentation and TWO underlying diagnoses.",A(3,["Collodion baby","Lamellar ichthyosis","Congenital ichthyosiform erythroderma (some are self-healing)"],false)],
["List FOUR elements of management.",A(4,["Humidified incubator","Bland emollient such as petrolatum","Monitor fluids, sodium and temperature","Watch for and treat infection","Eye lubrication and ophthalmology","Pain control"])]]},
{s:"A newborn girl has linear blisters along the lines of Blaschko on one leg.",p:[
["Name the diagnosis, inheritance and gene.",A(3,["Incontinentia pigmenti","X-linked dominant, usually lethal in males","IKBKG (NEMO)"],false)],
["List the FOUR skin stages and THREE other organs involved.",A(7,["Vesicular","Verrucous","Hyperpigmented","Atrophic or hypopigmented","Eyes (retinal vascular disease)","Brain (seizures)","Teeth, hair and nails"],false)]]},
{s:"A term infant cooled for HIE develops firm, red-purple nodules over the back in week 2.",p:[
["Name the diagnosis and the complication to screen for.",A(2,["Subcutaneous fat necrosis","Hypercalcemia, which can appear weeks later"],false)],
["List THREE treatments for that complication.",A(3,["Hydration","Furosemide","Low-calcium, low-vitamin-D feeds","Corticosteroids","Bisphosphonate (pamidronate)"])]]},
{s:"Skin signs with systemic meaning.",p:[
["A facial port-wine stain involves the forehead and upper eyelid. Name the syndrome, the gene and TWO complications.",A(4,["Sturge-Weber syndrome","Somatic GNAQ mutation","Seizures or hemiparesis from leptomeningeal angiomatosis","Glaucoma"],false)],
["A preterm infant on unfortified breast milk has a crusted rash around the mouth and perineum with diarrhea. Name the deficiency and a supporting laboratory finding.",A(2,["Zinc deficiency (acrodermatitis enteropathica if inherited: SLC39A4)","Low zinc with low alkaline phosphatase"],false)],
["A giant congenital melanocytic nevus covers the back. Name TWO serious complications.",A(2,["Melanoma","Neurocutaneous melanosis (image the brain and spine)"],false)]]},
{s:"An ex-24-week infant with severe BPD cries with handling. A chest radiograph shows a rib fracture.",p:[
["Name the underlying cause and THREE risk factors.",A(4,["Metabolic bone disease of prematurity","Prolonged parenteral nutrition or delayed fortified feeds","Diuretics and corticosteroids","Immobility; extreme prematurity; cholestasis"],false)]]},
{s:"Skeletal conditions.",p:[
["Name the genes and inheritance of osteogenesis imperfecta, and describe types I to IV in a few words each.",A(5,["COL1A1 or COL1A2; mostly autosomal dominant","I: mild, blue sclerae","II: perinatal lethal","III: progressive deformity","IV: moderate, normal sclerae"],false)],
["List FOUR risk factors for developmental dysplasia of the hip.",A(4,["Breech presentation","Female sex","Family history","First-born","Oligohydramnios","Tight swaddling with hips extended"])],
["List FOUR causes of a newborn not moving one arm.",A(4,["Brachial plexus palsy","Fracture of the clavicle or humerus","Septic arthritis or osteomyelitis","Congenital syphilis (pseudoparalysis)","Stroke or other central lesion"])]]}
]},
{id:"pharm",name:"Pharmacology and pain",qs:[
{s:"Sedatives and analgesics. Give the mechanism and TWO adverse effects of each.",p:[
["Morphine.",A(3,["Mu-opioid receptor agonist","Respiratory depression","Hypotension, ileus, urinary retention or tolerance"],false)],
["Dexmedetomidine.",A(3,["Selective alpha-2 adrenergic agonist","Bradycardia","Hypotension (little respiratory depression)"],false)],
["Phenobarbital.",A(3,["Enhances GABA-A receptor activity (prolongs chloride channel opening)","Sedation and respiratory depression","Hypotension; hepatic enzyme induction"],false)]]},
{s:"Indomethacin.",p:[
["State the mechanism.",A(1,["Non-selective cyclo-oxygenase inhibitor, reducing prostaglandin E₂ synthesis"],false)],
["List THREE adverse effects.",A(3,["Oliguria and reduced renal blood flow","Spontaneous intestinal perforation, especially with corticosteroids","Platelet dysfunction and bleeding","Reduced cerebral and mesenteric blood flow"])]]},
{s:"A former 28-week infant is to start domperidone for reflux.",p:[
["State how it works in the infant, and how it increases milk supply in mothers.",A(2,["Peripheral dopamine D2 antagonist: prokinetic","Blocking dopamine raises prolactin"],false)],
["Name the investigation needed first and ONE contraindication.",A(2,["ECG for baseline QTc","Long QT, or another QT-prolonging or CYP3A4-inhibiting drug such as fluconazole or erythromycin"],false)]]},
{s:"Drugs and breast milk.",p:[
["List FOUR factors that determine how much drug enters milk.",A(4,["Molecular weight","Lipid solubility","Protein binding","Ionization (weak bases are trapped in milk)","Maternal plasma level and half-life","Oral bioavailability in the infant"])],
["Explain why a mother on heparin or warfarin can breastfeed.",A(2,["Heparin: a large charged molecule that does not pass into milk and is not absorbed orally","Warfarin: highly protein-bound, so negligible amounts reach milk"],false)]]},
{s:"Pain in the NICU.",p:[
["List FIVE non-drug measures for procedural pain.",A(5,["Breastfeeding","Skin-to-skin contact","Oral sucrose","Non-nutritive sucking","Swaddling or facilitated tucking","Reducing light and noise; grouping care"])],
["List THREE reasons untreated repeated pain matters in preterm infants.",A(3,["Altered pain processing with later hypersensitivity","Physiological instability during procedures","Associations with altered brain development and poorer neurodevelopment","Altered stress hormone responses"])]]},
{s:"Medication safety.",p:[
["List FOUR reasons newborns are at higher risk of medication error.",A(4,["Weight-based doses that change day to day","Tenfold errors from dilutions and decimal points","Few neonatal formulations; off-label use","Immature, variable drug clearance","The patient cannot report symptoms","Many infusions running at once"])],
["Name TWO ways of calculating a pediatric dose.",A(2,["By body weight (mg/kg)","By body surface area (mg/m²)"],false)]]}
]},
{id:"ethics",name:"Ethics, research and QI",qs:[
{s:"Parents of a 28-week fetus ask that no resuscitation be given because they fear disability.",p:[
["Name the FOUR principles of medical ethics and apply each in one line.",A(4,["Autonomy: parents are the surrogate decision-makers, within limits","Beneficence: act in the infant's best interests; outcome at 28 weeks is good","Non-maleficence: avoid harm from either burdensome treatment or withholding effective treatment","Justice: treat this infant as any other with the same prognosis; fair use of resources"],false)],
["List FOUR steps when the team and parents cannot agree.",A(4,["Listen and explore the family's values, fears and understanding","Give clear outcome information; repeat meetings with a consistent team","Offer a second opinion","Involve ethics consultation, social work and spiritual care","Offer a time-limited trial with agreed review points","Legal or tribunal review as a last resort"])]]},
{s:"A mother who speaks little English is asked to consent to surgery for her infant. Her cousin interprets, she has just had morphine, and she ticked a box saying she cannot read.",p:[
["List the FOUR elements of valid consent.",A(4,["Capacity","Adequate disclosure of information","Understanding","Voluntariness"],false)],
["List THREE barriers in this case and how you would address them.",A(3,["Language: use a professional interpreter, not a relative","Capacity may be impaired by opioid: reassess when clear","Literacy: explain verbally, check understanding by teach-back, do not rely on the written form"],false)]]},
{s:"Choose the best study design for each question and give one limitation.",p:[
["What is the prevalence of NEC in Canadian NICUs?",A(1,["Cross-sectional study: no information on timing or cause"],false)],
["Is formula feeding associated with NEC, using existing records?",A(1,["Case-control study: recall and selection bias; cannot give incidence"],false)],
["Do probiotics prevent NEC?",A(1,["Randomized controlled trial: cost, time, limited generalizability"],false)],
["What is the neurodevelopmental outcome after NEC?",A(1,["Cohort study: loss to follow-up and confounding"],false)]]},
{s:"Reading a trial report.",p:[
["Name the FOUR stages of a CONSORT flow diagram.",A(4,["Enrolment","Allocation","Follow-up","Analysis"],false)],
["Define minimization.",A(1,["An allocation method that assigns each new participant to the arm that best balances chosen prognostic factors across groups"],false)],
["List THREE inputs to a sample size calculation.",A(3,["Significance level (alpha)","Power (1 − beta)","Smallest clinically important difference","Baseline event rate or variance","Expected loss to follow-up"])],
["A test has an area under the ROC curve of 0.59. Interpret it.",A(1,["Poor discrimination: 0.5 is chance and 1.0 is perfect"],false)]]},
{s:"A laptop holding research data is left in a café.",p:[
["List FOUR steps to take.",A(4,["Report at once to the research ethics board and the institution's privacy office","Tell the principal investigator or supervisor","Try to recover the device; trigger remote lock or wipe","Establish what was on it: identifiable or not, encrypted or not","Notify affected participants if required","Review and fix data handling to prevent recurrence"])],
["List THREE ways to protect research data.",A(3,["De-identify and keep the key separately","Encrypt devices and files","Store on secure institutional servers, not personal devices","Limit access to named study staff"])]]},
{s:"An umbilical line extravasates and causes liver injury. The line has been removed.",p:[
["List FOUR steps in leading the response.",A(4,["Make sure the infant has the care needed","Disclose to the family promptly: facts, apology, plan","Document in the chart","Report through the safety reporting system","Support the staff involved","Lead or request a system review and share what is learned"])]]},
{s:"Systems and capacity.",p:[
["Give one way a neonatologist improves care at the micro, meso and macro level.",A(3,["Micro: bedside practice and the unit team, e.g. leading a local QI project","Meso: the hospital or health region, e.g. regional guidelines and transport pathways","Macro: provincial or national, e.g. Canadian Neonatal Network benchmarking, CPS statements, advocacy"],false)],
["Your 16-bed community unit is short of nurses when twins at 29 weeks are about to deliver. List FOUR steps.",A(4,["Call the regional tertiary unit and transport team; ask whether in-utero transfer is still possible","Activate the surge plan: call in staff and the administrator on call","Review current patients for transfer, step-down or discharge","Assemble two resuscitation teams and equipment","Confirm steroids and magnesium with obstetrics, and keep the family informed"])]]},
{s:"Organ donation.",p:[
["A mother asks whether her newborn with anencephaly can donate organs. State your answer and the reason.",A(2,["Not as a neurological-death donor","Brainstem function persists, so criteria for death by neurological criteria are not met; donation after circulatory death is seldom feasible because of size and unpredictable time to death"],false)]]}
]}
];
})();
