# FileSure – CIN Checker

FileSure is a web-based tool that validates Indian Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

It helps users check identifier formats, understand company details, and process multiple identifiers at once.

## Features

- Validate multiple CINs and LLPINs in one submission.
- Identify valid and invalid formats.
- Extract entity type and listing status.
- Identify state and incorporation year from CIN.
- Display company type.
- Show validation errors for incorrect identifiers.
- View total, valid, and invalid identifier summaries.
- Export validation results as a CSV file.
- Responsive and user-friendly interface.

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- Lucide React

## Getting Started

Clone the repository:

```bash
git clone https://github.com/kaurashi/cin-checker.git
```

Navigate to the project directory:

```bash
cd cin-checker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Important Note

FileSure performs format-based validation and extracts information encoded in the identifier. It does not verify the actual registration status or existence of a company against the MCA database.

## Author

Ashmeet Kaur

GitHub: https://github.com/kaurashi
