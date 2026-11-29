export const ROLE_LABELS: Record<string, string> = {
  super_admin: "Super Administrator",
  facility_admin: "Facility Administrator",
  doctor: "Medical Doctor",
  nurse: "Nurse",
  community_health_officer: "Community Health Officer",
  lab_scientist: "Laboratory Scientist",
  pharmacist: "Pharmacist",
  receptionist: "Receptionist",
  accountant: "Accountant",
  records_officer: "Records Officer",
};

// Roles a Facility Administrator can assign (Super Administrator excluded)
export const ASSIGNABLE_ROLES = Object.keys(ROLE_LABELS).filter(
  (r) => r !== "super_admin"
);
