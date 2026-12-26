const stateCodes = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal"
};

const companyTypes = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  FLC: "Foreign Company",
  FTC: "Foreign Company",
  GLC: "Government Company",
  NPL: "Not-for-Profit Company"
};

export function validateIdentifier(identifier) {
  const value = identifier.trim().toUpperCase();

  const result = {
    identifier: value,
    valid: false,
    entity: "",
    listing: "",
    state: "",
    year: "",
    companyType: "",
    error: ""
  };

  const llpinPattern = /^[A-Z]{3}-\d{4}$/;

  if (llpinPattern.test(value)) {
    result.valid = true;
    result.entity = "LLP";
    result.listing = "N/A";
    result.companyType = "Limited Liability Partnership";
    return result;
  }

  const cinPattern = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;

  const match = value.match(cinPattern);

  if (!match) {
    result.error = "Invalid format. Expected a 21-character CIN or LLPIN (AAA-1234).";
    return result;
  }

  const [, listingCode, , stateCode, year, typeCode] = match;

  if (!stateCodes[stateCode]) {
    result.error = "Invalid state code in CIN.";
    return result;
  }

  if (Number(year) < 1857 || Number(year) > new Date().getFullYear()) {
    result.error = "Invalid incorporation year.";
    return result;
  }

  result.valid = true;
  result.entity = "Company";
  result.listing = listingCode === "L" ? "Listed" : "Unlisted";
  result.state = stateCodes[stateCode];
  result.year = year;
  result.companyType = companyTypes[typeCode] || typeCode;

  return result;
}
