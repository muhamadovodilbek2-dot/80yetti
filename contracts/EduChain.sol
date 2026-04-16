// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title EduChain
 * @dev Professional certificate and diploma management system on blockchain.
 */
contract EduChain is ERC721URIStorage, AccessControl {
    bytes32 public constant INSTITUTION_ROLE = keccak256("INSTITUTION_ROLE");
    
    uint256 private _nextTokenId;

    struct CertificateData {
        address student;
        string courseName;
        string major;
        string grade;
        uint256 issueDate;
        bool isValid;
    }

    mapping(uint256 => CertificateData) private _certificates;
    mapping(address => uint256[]) private _studentCertificates;

    event CertificateIssued(uint256 indexed tokenId, address indexed student, string courseName);
    event CertificateRevoked(uint256 indexed tokenId);
    event InstitutionAdded(address indexed institution);
    event InstitutionRemoved(address indexed institution);

    constructor(address initialAdmin) ERC721("EduChain Certificate", "EDU") {
        _grantRole(DEFAULT_ADMIN_ROLE, initialAdmin);
    }

    /**
     * @dev Add a new institution that can issue certificates.
     */
    function addInstitution(address institution) public onlyRole(DEFAULT_ADMIN_ROLE) {
        grantRole(INSTITUTION_ROLE, institution);
        emit InstitutionAdded(institution);
    }

    /**
     * @dev Remove an institution's issuing rights.
     */
    function removeInstitution(address institution) public onlyRole(DEFAULT_ADMIN_ROLE) {
        revokeRole(INSTITUTION_ROLE, institution);
        emit InstitutionRemoved(institution);
    }

    /**
     * @dev Issue a new certificate/diploma.
     */
    function issueCertificate(
        address student,
        string memory courseName,
        string memory major,
        string memory grade,
        string memory metadataURI
    ) public onlyRole(INSTITUTION_ROLE) returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        
        _safeMint(student, tokenId);
        _setTokenURI(tokenId, metadataURI);

        _certificates[tokenId] = CertificateData({
            student: student,
            courseName: courseName,
            major: major,
            grade: grade,
            issueDate: block.timestamp,
            isValid: true
        });

        _studentCertificates[student].push(tokenId);

        emit CertificateIssued(tokenId, student, courseName);
        return tokenId;
    }

    /**
     * @dev Revoke a certificate (in case of fraud or error).
     */
    function revokeCertificate(uint256 tokenId) public onlyRole(INSTITUTION_ROLE) {
        require(_exists(tokenId), "Certificate does not exist");
        _certificates[tokenId].isValid = false;
        emit CertificateRevoked(tokenId);
    }

    /**
     * @dev Get certificate details.
     */
    function getCertificate(uint256 tokenId) public view returns (CertificateData memory) {
        require(_exists(tokenId), "Certificate does not exist");
        return _certificates[tokenId];
    }

    /**
     * @dev Get all certificates for a student.
     */
    function getStudentCertificates(address student) public view returns (uint256[] memory) {
        return _studentCertificates[student];
    }

    /**
     * @dev Check if a certificate is valid.
     */
    function verify(uint256 tokenId) public view returns (bool) {
        if (!_exists(tokenId)) return false;
        return _certificates[tokenId].isValid;
    }

    // Overrides required by Solidity
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721URIStorage, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
