export const ABI = [
  {
    "inputs": [
      { "internalType": "address", "name": "initialAdmin", "type": "address" }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "indexed": true,
    "internalType": "uint256",
    "name": "tokenId",
    "type": "uint256"
  },
  {
    "anonymous": false,
    "indexed": true,
    "internalType": "address",
    "name": "student",
    "type": "address"
  },
  {
    "inputs": [
      { "internalType": "address", "name": "institution", "type": "address" }
    ],
    "name": "addInstitution",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "address", "name": "student", "type": "address" },
      { "internalType": "string", "name": "courseName", "type": "string" },
      { "internalType": "string", "name": "major", "type": "string" },
      { "internalType": "string", "name": "grade", "type": "string" },
      { "internalType": "string", "name": "metadataURI", "type": "string" }
    ],
    "name": "issueCertificate",
    "outputs": [
      { "internalType": "uint256", "name": "", "type": "uint256" }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "uint256", "name": "tokenId", "type": "uint256" }
    ],
    "name": "getCertificate",
    "outputs": [
      {
        "components": [
          { "internalType": "address", "name": "student", "type": "address" },
          { "internalType": "string", "name": "courseName", "type": "string" },
          { "internalType": "string", "name": "major", "type": "string" },
          { "internalType": "string", "name": "grade", "type": "string" },
          { "internalType": "uint256", "name": "issueDate", "type": "uint256" },
          { "internalType": "bool", "name": "isValid", "type": "bool" }
        ],
        "internalType": "struct EduChain.CertificateData",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "address", "name": "student", "type": "address" }
    ],
    "name": "getStudentCertificates",
    "outputs": [
      { "internalType": "uint256[]", "name": "", "type": "uint256[]" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "uint256", "name": "tokenId", "type": "uint256" }
    ],
    "name": "verify",
    "outputs": [
      { "internalType": "bool", "name": "", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];
