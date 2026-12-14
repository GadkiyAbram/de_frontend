import type {Applicant} from "./types/types";

interface ApplicantsTableProps {
    applicants: Applicant[];
}

export default function ApplicantsTable({
                                            applicants,
                                        }: ApplicantsTableProps) {
    if (applicants.length === 0) {
        return <p className="empty-state">No applicants found.</p>;
    }

    return (
        <div className="table-container">
            <table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>First name</th>
                    <th>Last name</th>
                    <th>City</th>
                    <th>Status</th>
                </tr>
                </thead>

                <tbody>
                {applicants.map((applicant) => (
                    <tr key={applicant.id}>
                        <td>{applicant.id}</td>
                        <td>{applicant.firstName}</td>
                        <td>{applicant.lastName}</td>
                        <td>{applicant.city}</td>
                        <td>
            <span
                className={`status status-${applicant.status.toLowerCase()}`}
            >
    {applicant.status}
    </span>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}