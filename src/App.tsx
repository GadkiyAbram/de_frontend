import { useMemo, useState } from "react";
import ApplicantsTable from "./ApplicantsTable";
import type { Applicant, ApplicantStatus } from "./types/types";

const initialApplicants: Applicant[] = [
    {
        id: 1001,
        firstName: "Emma",
        lastName: "Clark",
        city: "Munich",
        status: "Draft",
    },
    {
        id: 1002,
        firstName: "Noah",
        lastName: "Taylor",
        city: "Berlin",
        status: "Submitted",
    },
    {
        id: 1003,
        firstName: "Olivia",
        lastName: "Brown",
        city: "Hamburg",
        status: "Review",
    },
    {
        id: 1004,
        firstName: "Liam",
        lastName: "Wilson",
        city: "Munich",
        status: "Approved",
    },
];

const statuses: Array<"All" | ApplicantStatus> = [
    "All",
    "Draft",
    "Submitted",
    "Review",
    "Approved",
    "Rejected",
];

export default function App() {
    const [applicants] = useState<Applicant[]>(initialApplicants);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] =
        useState<"All" | ApplicantStatus>("All");

    const filteredApplicants = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return applicants.filter((applicant) => {
            const fullName =
                `${applicant.firstName} ${applicant.lastName}`.toLowerCase();

            const matchesSearch =
                fullName.includes(normalizedSearch) ||
                applicant.city.toLowerCase().includes(normalizedSearch) ||
                String(applicant.id).includes(normalizedSearch);

            const matchesStatus =
                statusFilter === "All" || applicant.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [applicants, search, statusFilter]);

    return (
        <main className="dashboard">
            <header className="page-header">
                <div>
                    <p className="eyebrow">RESIDENCE MANAGEMENT</p>
                    <h1>Applicants</h1>
                    <p className="subtitle">
                        Manage residence applications in one place.
                    </p>
                </div>

                <span className="record-count">
          {filteredApplicants.length} records
        </span>
            </header>

            <section className="panel">
                <div className="toolbar">
                    <input
                        type="search"
                        placeholder="Search name, city or ID..."
                        value={search}
                        onChange={(event) => setSearch(event.currentTarget.value)}
                        aria-label="Search applicants"
                    />

                    <select
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(
                                event.currentTarget.value as "All" | ApplicantStatus,
                            )
                        }
                        aria-label="Filter by status"
                    >
                        {statuses.map((status) => (
                            <option key={status} value={status}>
                                {status === "All" ? "All statuses" : status}
                            </option>
                        ))}
                    </select>
                </div>

                <ApplicantsTable applicants={filteredApplicants} />
            </section>

            <footer>Residence Management · Development version</footer>
        </main>
    );
}