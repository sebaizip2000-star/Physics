// The teaching order for the home page: each topic comes after the ones it relies on.
// Stage: [name, why it comes here, topic ids in order]. Every subtopic in spec.js must appear once.
const COURSE = [
 ['Motion and forces','How things move, then why they move. Nearly every later topic uses force or speed.',['motion','forces','stopping','springs']],
 ['Energy','A force that moves something transfers energy, so this follows on directly.',['stores','work','heat']],
 ['Matter','Uses force and energy to explain pressure, heating and gases.',['pressure','heating','gases']],
 ['Electricity','Starts with charge and voltage, then builds up to circuits and the mains.',['current','circuits','mains','static']],
 ['Waves','The basics first. Light and sound are both examples of them.',['waves','em','light','tir','sound']],
 ['Magnets, motors and power supply','You need current and voltage for all of this. It ends with how electricity reaches your home.',['magnetism','motors','induction','transformers','generation']],
 ['Momentum and moments','More demanding force questions, all for Paper 2.',['momentum','moments']],
 ['Radioactivity','The nucleus: how it decays, splits and joins together.',['radiation','half-life','uses','fission']],
 ['Space','Brings together gravity, fusion and waves.',['orbits','stars','cosmology']]
];
