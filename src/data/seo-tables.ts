import { project } from "@/data/project";
import { fourBhkAreaLabel, projectFacts, sixBhkAreaLabel } from "@/data/project-facts";

// Answer-first tables shown on the guide pages. Every value comes from the
// approved fact files (project.ts, project-facts.ts), so a fact changes in one place.
export type SeoTable = { caption: string; columns: string[]; rows: string[][] };

const amenityNames = [
  ...project.amenities.wellness.map((item) => item.name),
  "Cinema / theatre",
  "Residents lounge",
  "Landscaped open spaces",
];

export const projectAtAGlance: SeoTable = {
  caption: "Shivalik Présenté at a glance",
  columns: ["Detail", "Published information"],
  rows: [
    ["Developer", projectFacts.developerName],
    ["Location", `Inside ${projectFacts.location}`],
    ["Residences", `${projectFacts.totalResidences} in total: ${projectFacts.simplexResidences} simplex residences and ${projectFacts.duplexPenthouses} duplex penthouses`],
    ["Configurations", "4 BHK residences and 6 BHK duplex penthouses (no 5 BHK is listed)"],
    ["4 BHK published area", `Approximately ${fourBhkAreaLabel}`],
    ["6 BHK duplex published area", `Approximately ${sixBhkAreaLabel}`],
    ["Internal height", projectFacts.internalHeight],
    ["Privacy", "Private lift foyer and no shared walls"],
    ["Outlook", projectFacts.riverOrientation],
    ["Architecture", `Three residential expressions: ${project.towers.join(", ")}`],
    ["Amenities", amenityNames.join(", ")],
    ["Price, RERA number and possession date", "Shared on request with current, dated documents; not yet published on this website"],
  ],
};

export const configurationComparison: SeoTable = {
  caption: "4 BHK residence vs 6 BHK duplex penthouse",
  columns: ["", "4 BHK residence", "6 BHK duplex penthouse"],
  rows: [
    ["Number in the collection", `${projectFacts.simplexResidences} simplex residences`, `${projectFacts.duplexPenthouses} duplex penthouses`],
    ["Published area", `Approx. ${fourBhkAreaLabel}`, `Approx. ${sixBhkAreaLabel}`],
    ["Levels", "One level", "Two levels"],
    ["Private lift foyer", "Yes", "Yes"],
    ["No shared walls", "Yes", "Yes"],
    ["Riverfront-facing", "Yes", "Yes"],
    ["Floating vista decks", "Listed feature", "Confirm on the exact plan"],
    ["Often suits", "Households that want every key room on one level", "Households that want more rooms and separation between levels"],
    ["Price", "Quoted per residence on request", "Quoted per residence on request"],
  ],
};

export const quotationChecklist: SeoTable = {
  caption: "What a complete Shivalik Présenté quotation should list",
  columns: ["Item", "Why it matters"],
  rows: [
    ["Exact residence, floor and orientation", "Price can differ by floor, view and position in the building"],
    ["Area basis and statutory area statement", `Published ranges use the label "RA"; ask how it relates to carpet area`],
    ["Base consideration and any premiums", "Shows what the headline figure covers"],
    ["Parking", "Confirm allocation and whether it is charged separately"],
    ["Taxes, stamp duty and registration", "Part of the real acquisition cost"],
    ["Maintenance deposits and other charges", "Recurring and one-time costs beyond the base price"],
    ["Payment plan and validity date", "Instalments, milestones and how long the quote holds"],
  ],
};

export const publishedSpecifications: SeoTable = {
  caption: "Published specifications of the residences",
  columns: ["Feature", "Published information", "What to request"],
  rows: [
    ["4 BHK residences", `Approx. ${fourBhkAreaLabel}, on one level`, "Dimensioned plan and statutory area statement"],
    ["6 BHK duplex penthouses", `Approx. ${sixBhkAreaLabel}, over two levels`, "Plans of both levels, with the internal stair and lift"],
    ["Internal height", projectFacts.internalHeight, "Finished clear height in each room, below any false ceiling"],
    ["Arrival", "Private lift foyer", "Foyer dimensions, access control and arrangements during lift maintenance"],
    ["Walls between homes", "No shared walls", "Floor plate showing the neighbouring residence, shafts and lifts"],
    ["Decks", "Floating vista decks on the 4 BHK residences", "Deck size, finish, drainage and waterproofing"],
    ["Outlook", projectFacts.riverOrientation, "Floor, orientation and sightline of the exact residence"],
    ["Finishes, kitchen, bathrooms and building services", "Not published on this website", "The current, dated specification schedule"],
  ],
};

export const specificationSchedule: SeoTable = {
  caption: "What a complete specification schedule should state",
  columns: ["Part of the home", "Ask the schedule to state"],
  rows: [
    ["Flooring and walls", "Material and finish for each room, including decks and the foyer"],
    ["Kitchen and utility", "What is fitted, what is only provisioned and what the buyer completes"],
    ["Bathrooms", "Sanitaryware, fittings, waterproofing and hot-water provision"],
    ["Doors, windows and glazing", "Frame material, glass type, hardware and acoustic performance"],
    ["Air conditioning", "System type, which rooms are covered and who maintains the equipment"],
    ["Electrical load and backup", "Load per residence and what any backup supply runs inside the home"],
    ["Lifts and parking", "Passenger and service lifts, allotted parking and provision for EV charging"],
    ["Security and automation", "Access control, visitor management, CCTV and any smart-home provision"],
  ],
};

export const amenitySchedule: SeoTable = {
  caption: "Shivalik Présenté amenities and what to ask about each",
  columns: ["Amenity", "Type", "Useful question"],
  rows: [
    ["Infinity swimming pool", "Wellness", "What are its size, depth and operating season?"],
    ["Fitness centre", "Wellness", "Which equipment is included, and what are the hours?"],
    ["Wellness and spa spaces", "Wellness", "Which treatments or rooms are planned, and are they staffed?"],
    ["Cinema / theatre", "Leisure", "How many people does it seat, and how is it booked?"],
    ["Indoor recreation", "Leisure", "Which games or activities are planned?"],
    ["Banquet and entertainment areas", "Leisure and social", "What is the guest capacity, and is there a charge?"],
    ["Residents lounge", "Social", "Is it open all day, and are guests welcome?"],
    ["Dining and private gathering spaces", "Social", "Is there a kitchen or catering support?"],
    ["Landscaped open spaces with seating and relaxation zones", "Outdoor", "Which areas are shaded, quiet or step-free?"],
  ],
};

const connectivity = (name: string) => project.locationContext.connectivity.find((item) => item.name === name)?.description ?? "Ask the project team";

export const locationAtAGlance: SeoTable = {
  caption: "Shivalik Présenté location at a glance",
  columns: ["Detail", "Published information"],
  rows: [
    ["District", "Inside GIFT City"],
    ["City and state", "Gandhinagar, Gujarat"],
    ["Wider region", project.locationContext.region],
    ["River", "Sabarmati riverfront-facing residences"],
    ["Business district", connectivity("Business District")],
    ["Airport", "Sardar Vallabhbhai Patel International Airport"],
    ["Metro", connectivity("Metro")],
    ["Exact address and site pin", "Not yet published on this website; ask the project team"],
  ],
};

export const journeysToTest: SeoTable = {
  caption: "Journeys to test before you decide",
  columns: ["Destination", "What to check on a real trip"],
  rows: [
    ["Your office in GIFT City or IFSC", "Door to door to the exact building, including parking and security access"],
    ["Central Gandhinagar", "The route you would use for schools, healthcare and daily errands"],
    ["Ahmedabad", "Both directions, at the hours your household would travel"],
    ["Airport", "An early-morning and an evening trip, with luggage and drop-off time"],
    ["Metro", "The nearest station in use today, how you reach it and the current timetable"],
  ],
};

export const unpublishedDetails: SeoTable = {
  caption: "Not yet published here, and what to ask for",
  columns: ["Detail", "What to request from the project team"],
  rows: [
    ["Current price range and payment plan", "A dated, itemised quotation for the exact residence"],
    ["RERA registration number and date", "The current registration details, to match on the Gujarat RERA portal"],
    ["Launch and possession dates", "The dates in the current official documents and the agreement"],
    ["Statutory carpet and other area definitions", "The statutory area statement, and how RA relates to it"],
    ["Exact project address", "The site location and approach route"],
    ["Possession status and construction stage", "The latest dated construction update"],
    ["Tower and floor count", "The current sanctioned plan"],
    ["Parking allocation", "The allocation for the exact residence and any separate charge"],
    ["Legal promoter entity", "The promoter name on the RERA record and in the agreement"],
    ["Architect and project consultants", "The current consultant list"],
  ],
};
