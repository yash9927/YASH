export const company = {
  brandName: 'Blue Sky Support', legalName: 'Blue Sky Support Manpower India Private Limited',
  website: 'https://blueskysupport.in/', city: 'Faridabad', state: 'Haryana', postalCode: '121005', country: 'India',
  address: 'H. No. 340, near KD School, Prem Gali, Nangla Enclave Part 2, Nangla Enclave Part 1, Nangla Gujran, Faridabad, Haryana 121005, India',
  cin: 'U80200HR2025PTC127899', incorporated: '24 January 2025', status: 'Active', registrar: 'RoC Delhi', classification: 'Security systems service activities',
  phone: '', whatsapp: '', email: '', mapUrl: '', formEndpoint: '', officeHours: '', privacyEmail: '',
  socials: { linkedin: '', facebook: '', instagram: '' },
  serviceArea: 'Faridabad, Delhi NCR, Haryana, and surrounding industrial regions',
} as const;

export const navigation = [
  {label:'Home',to:'/'},{label:'About',to:'/about'},{label:'Services',to:'/services'},{label:'Industries',to:'/industries'},{label:'Employers',to:'/employers'},{label:'Jobs',to:'/jobs'},{label:'Contact',to:'/contact'},
] as const;

export const services = [
  {title:'Contract Manpower Support',description:'Flexible workforce coordination aligned with defined operating needs.',roles:['Production associates','Helpers','Line support'],use:'Planned capacity, seasonal demand, and operational continuity.',benefit:'A clearer route from requirement definition to workforce coordination.'},
  {title:'Skilled Workforce Coordination',description:'Role-led sourcing support for technically capable industrial personnel.',roles:['CNC operators','Robot programmers','Technicians'],use:'Technical functions where experience and role fit matter.',benefit:'Screening criteria shaped around your work environment.'},
  {title:'Semi-Skilled & General Workforce',description:'Workforce support for repeatable production and operational tasks.',roles:['Machine helpers','Packers','Material handlers'],use:'Shop floors, packaging lines, and general operations.',benefit:'Requirements can be tailored by shift, skill level, and location.'},
  {title:'Industrial Staffing Support',description:'Coordination for defined industrial roles and deployment requirements.',roles:['Production supervisors','Operators','Quality helpers'],use:'Manufacturing units and industrial contractors.',benefit:'One structured brief for varied role requirements.'},
  {title:'Production & Shop-Floor Support',description:'People support for production-linked and shop-floor functions.',roles:['Assembly workers','Line operators','Production helpers'],use:'Assembly, processing, and line-side support.',benefit:'Role briefs can reflect shifts, environment, and joining timelines.'},
  {title:'Warehouse & Logistics Workforce',description:'Staffing coordination for movement, storage, and dispatch functions.',roles:['Pickers','Packers','Loaders'],use:'Warehouses, distribution centres, and dispatch operations.',benefit:'Support mapped to throughput and shift requirements.'},
  {title:'Facility Support Personnel',description:'Configurable people support for day-to-day facility functions.',roles:['Housekeeping staff','Office support','Maintenance helpers'],use:'Factories, offices, and managed facilities.',benefit:'A practical scope agreed before coordination begins.'},
  {title:'Security-Support Staffing',description:'Staffing discussions for security-support functions, subject to scope and applicable requirements.',roles:['Gate support','Access-desk support','Site support'],use:'Controlled sites and facility operations.',benefit:'Site conditions and responsibilities clarified during consultation.'},
  {title:'Recruitment & Screening Support',description:'Candidate sourcing and preliminary screening against an agreed brief.',roles:['Operators','Supervisors','Technical roles'],use:'Direct or project-based hiring needs.',benefit:'More consistent candidate information for employer review.'},
  {title:'Payroll & Compliance Coordination',description:'An optional discussion area, available only where confirmed in the final commercial and statutory scope.',roles:['Custom requirement'],use:'Engagements needing an agreed administrative model.',benefit:'Responsibilities can be documented before deployment.'},
] as const;

export const industries = [
  ['Manufacturing','Production, assembly, quality-support, and plant operations.'],['Automotive & Auto Components','Role-based support for component and ancillary operations.'],['Engineering','Skilled and semi-skilled coordination for engineering environments.'],['Warehousing','People support for receiving, storage, picking, and dispatch.'],['Logistics','Workforce requirements across handling and movement functions.'],['FMCG & Packaging','Shift-aligned support for packing and production workflows.'],['Electronics','Careful role matching for assembly and support requirements.'],['Construction Support','Defined site-support roles, subject to project scope.'],['Facility Operations','Personnel for agreed facility and workplace functions.'],['Security-Support Operations','Site-support staffing discussed against applicable requirements.'],
] as const;
