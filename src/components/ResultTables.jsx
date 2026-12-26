import { Download } from "lucide-react";

function ResultTables({ results }) {
  if (!results || results.length === 0) return null;

  const exportCSV = () => {
    const headers = [
      "Identifier",
      "Status",
      "Entity",
      "Listing",
      "State",
      "Year",
      "Company Type",
      "Error"
    ];

    const rows = results.map((result) => [
      result.identifier,
      result.valid ? "Valid" : "Invalid",
      result.entity,
      result.listing,
      result.state,
      result.year,
      result.companyType,
      result.error
    ]);

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "filesure-validation-results.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="results-section">
      <div className="results-heading">
        <h2>Verification Results</h2>

        <button
          className="export-button"
          onClick={exportCSV}
          type="button"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Identifier</th>
              <th>Status</th>
              <th>Entity</th>
              <th>Listing</th>
              <th>State</th>
              <th>Year</th>
              <th>Company Type</th>
              <th>Error</th>
            </tr>
          </thead>

          <tbody>
            {results.map((result, index) => (
              <tr key={`${result.identifier}-${index}`}>
                <td className="identifier-cell">
                  {result.identifier}
                </td>
                <td>
                  <span
                    className={`status-badge ${
                      result.valid ? "status-valid" : "status-invalid"
                    }`}
                  >
                    {result.valid ? "Valid" : "Invalid"}
                  </span>
                </td>
                <td>{result.entity || "—"}</td>
                <td>{result.listing || "—"}</td>
                <td>{result.state || "—"}</td>
                <td>{result.year || "—"}</td>
                <td>{result.companyType || "—"}</td>
                <td className="error-cell">{result.error || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ResultTables;
