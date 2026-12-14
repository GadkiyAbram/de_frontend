export type ApplicantStatus =
    | "Draft"
    | "Submitted"
    | "Review"
    | "Approved"
    | "Rejected";

export interface Applicant {
    id: number;
    firstName: string;
    lastName: string;
    city: string;
    status: ApplicantStatus;
}