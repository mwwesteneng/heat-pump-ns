// Afvinklijst voor het huisbezoek (/survey-guide). Dezelfde lijst staat in de PDF: draai na een wijziging `node scripts/flyers.mjs survey`.
export const surveyItems = [
  { id: "boiler", kind: "Photo", title: "Your boiler", text: "One of the whole boiler with the pipes underneath, and one of the label with the make and model." },
  { id: "cylinder", kind: "Photo", title: "Your hot water cylinder", text: "The whole cylinder and the space around it. No cylinder? Take a photo of a cupboard where one could go." },
  { id: "radiators", kind: "Photo", title: "Your radiators", text: "One photo per radiator, with some wall around it. Go room by room, so we know which is which." },
  { id: "fuse-board", kind: "Photo", title: "Your fuse board and meter", text: "Open the front flap so we can read the switches. Never take off the cover itself." },
  { id: "outside", kind: "Photo", title: "Your outside space", text: "Stand a few steps back from where the unit could go. Show the wall, nearby windows and the boundary." },
  { id: "bill", kind: "Paper", title: "A recent energy bill", text: "We're looking for how much energy you use in a year, in kWh. You can cover up your payment details." },
  { id: "epc", kind: "Paper", title: "Your EPC, if you have one", text: "The certificate that rates your home from A to G. You can look it up for free on GOV.UK." },
] as const;
