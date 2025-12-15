// Customer.js
import React, { useState, useEffect ,useRef} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button } from 'react-bootstrap';
import './Staffs.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faFilePdf, faFileCsv } from '@fortawesome/free-solid-svg-icons';
import * as XLSX from 'xlsx';
import { Document, Page, Text, View, StyleSheet, PDFViewer } from '@react-pdf/renderer';
import jsPDF from 'jspdf';
import 'jspdf-autotable';


function Staff() {
  const [staffData, setStaffData] = useState([]);
  const navigate = useNavigate();
  const componentRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Staffs');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setStaffData(data.data);
      } catch (error) {
        console.error('Error fetching staff data:', error);
      }
    };

    fetchData();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${day}-${month}-${year}`;
  };

  const handleEdit = (staffId) => {
    console.log(`Edit staff with ID: ${staffId}`);
    navigate(`Staffs/Ustaff/${staffId}`);
  };

  const handleAdd = () => {
    console.log('Add new staff');
  };

  
const handleExportPDF = () => {
  const doc = new jsPDF();
  doc.setFontSize(12);

  // Set border for entire page
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const borderWidth = pageWidth - 20; 
  const borderHeight = pageHeight - 20;
  const borderXOffset = 10; 
  const borderYOffset = 10; 

  // Add border
  doc.setLineWidth(0.5);
  doc.setDrawColor(0, 0, 0); 

  doc.rect(borderXOffset, borderYOffset, borderWidth, borderHeight);
  // Header
  const emailText = 'info@aquaholic.com';
  const phone = '9995993395';
  const addressText  = 'Alappuzha, Kerala';
  
  // Left align header
  doc.text(emailText, 20, 40);
  doc.text(phone, 20, 50);

  const addressTextWidth = doc.getStringUnitWidth(addressText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
  const addressXOffset = (doc.internal.pageSize.getWidth() - addressTextWidth) / 2;
  doc.setTextColor(34, 179, 193); 
  doc.text(addressText, addressXOffset, 55); 

  // Center align logo
  const logoImg = new Image();
  logoImg.src = '/images/Aquaholic3.png'; 
  const logoWidth = 70; 
  const logoHeight = 50; 
  const logoXOffset = (doc.internal.pageSize.getWidth() - logoWidth) / 2;
  doc.addImage(logoImg, 'PNG', logoXOffset, 10, logoWidth, logoHeight);

  doc.setTextColor(0, 0, 0); 

  // Right align date and time
    const currentDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const dateTextWidth = doc.getStringUnitWidth(currentDate) * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const dateXOffset = doc.internal.pageSize.getWidth() - 20 - dateTextWidth;
    doc.text(currentDate, dateXOffset, 40);

  
  // Right align time
  const currentTime = new Date().toLocaleTimeString();
  const timeTextWidth = doc.getStringUnitWidth(currentTime) * doc.internal.getFontSize() / doc.internal.scaleFactor;
  const timeXOffset = doc.internal.pageSize.getWidth() - 20 - timeTextWidth;
  doc.text(currentTime, timeXOffset, 50);



  doc.setLineWidth(1);
  doc.setDrawColor(34, 179, 193); 
  doc.line(14, 60, doc.internal.pageSize.getWidth() - 14, 60);
  // Table heading
  doc.setFontSize(20); 
  doc.setFont('helvetica', 'bold'); 
  doc.setTextColor(0, 0, 0); 
  const textWidth = doc.getStringUnitWidth('Staff Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
  const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
  doc.text('Staff Details', xOffset, 80); 
  doc.setTextColor(0); 

  // Table
  doc.autoTable({
    startY: 90, 
    head: [['Sl.No', 'Username', 'Staff Name', 'City', 'District', 'State', 'Phone', 'Date of Birth', 'Gender', 'Join Date', 'Role']],
    body: staffData.map((staff, index) => [
      index + 1,
      staff.username,
      `${staff.s_fname} ${staff.s_mname} ${staff.s_lname}`,
      staff.s_city,
      staff.s_dist,
      staff.s_state,
      staff.s_phone,
      formatDate(staff.s_dob),
      staff.s_gender === 'M' ? 'Male' : (staff.s_gender === 'F' ? 'Female' : 'Others'),
      formatDate(staff.s_join),
      staff.s_role,

    ]),
    theme: 'grid', 
    headStyles: {
      fillColor: [34, 179, 193], 
      textColor: [255, 255, 255] 
    },
    styles: {
      textColor: [0, 0, 0], 
      fontSize: 7,
      cellWidth: 'wrap'
    }
  });

  // Add line before footer
  doc.setLineWidth(0.5);
  doc.setDrawColor(0); // Reset color to black
  doc.line(14, doc.internal.pageSize.getHeight() - 20, doc.internal.pageSize.getWidth() - 14, doc.internal.pageSize.getHeight() - 20);

  // Footer
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8); // Reduced font size for the footer
    doc.text(`Page ${i} of ${totalPages}`, doc.internal.pageSize.getWidth() / 2, doc.internal.pageSize.getHeight() - 15, { align: 'center' });
  }

  doc.save('Staff_details.pdf');
};


const handlePrint = () => {
  const doc = new jsPDF();
  doc.setFontSize(12);

  // Set border for entire page
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const borderWidth = pageWidth - 20; 
  const borderHeight = pageHeight - 20;
  const borderXOffset = 10; 
  const borderYOffset = 10; 

  // Add border
  doc.setLineWidth(0.5);
  doc.setDrawColor(0, 0, 0); 

  doc.rect(borderXOffset, borderYOffset, borderWidth, borderHeight);
  // Header
  const emailText = 'info@aquaholic.com';
  const phone = '9995993395';
  const addressText  = 'Alappuzha, Kerala';
  
  // Left align header
  doc.text(emailText, 20, 40);
  doc.text(phone, 20, 50);

  const addressTextWidth = doc.getStringUnitWidth(addressText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
  const addressXOffset = (doc.internal.pageSize.getWidth() - addressTextWidth) / 2;
  doc.setTextColor(34, 179, 193); 
  doc.text(addressText, addressXOffset, 55); 

  // Center align logo
  const logoImg = new Image();
  logoImg.src = '/images/Aquaholic3.png'; 
  const logoWidth = 70; 
  const logoHeight = 50; 
  const logoXOffset = (doc.internal.pageSize.getWidth() - logoWidth) / 2;
  doc.addImage(logoImg, 'PNG', logoXOffset, 10, logoWidth, logoHeight);

  doc.setTextColor(0, 0, 0); 

  // Right align date and time
    const currentDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const dateTextWidth = doc.getStringUnitWidth(currentDate) * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const dateXOffset = doc.internal.pageSize.getWidth() - 20 - dateTextWidth;
    doc.text(currentDate, dateXOffset, 40);

  
  // Right align time
  const currentTime = new Date().toLocaleTimeString();
  const timeTextWidth = doc.getStringUnitWidth(currentTime) * doc.internal.getFontSize() / doc.internal.scaleFactor;
  const timeXOffset = doc.internal.pageSize.getWidth() - 20 - timeTextWidth;
  doc.text(currentTime, timeXOffset, 50);



  doc.setLineWidth(1);
  doc.setDrawColor(34, 179, 193); 
  doc.line(14, 60, doc.internal.pageSize.getWidth() - 14, 60);
  // Table heading
  doc.setFontSize(20); 
  doc.setFont('helvetica', 'bold'); 
  doc.setTextColor(0, 0, 0); 
  const textWidth = doc.getStringUnitWidth('Staff Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
  const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
  doc.text('Staff Details', xOffset, 80); 
  doc.setTextColor(0); 

  // Table
  doc.autoTable({
    startY: 90, 
    head: [['Sl.No', 'Username', 'Staff Name', 'City', 'District', 'State', 'Phone', 'Date of Birth', 'Gender', 'Join Date', 'Role']],
    body: staffData.map((staff, index) => [
      index + 1,
      staff.username,
      `${staff.s_fname} ${staff.s_mname} ${staff.s_lname}`,
      staff.s_city,
      staff.s_dist,
      staff.s_state,
      staff.s_phone,
      formatDate(staff.s_dob),
      staff.s_gender === 'M' ? 'Male' : (staff.s_gender === 'F' ? 'Female' : 'Others'),
      formatDate(staff.s_join),
      staff.s_role,

    ]),
    theme: 'grid', 
    headStyles: {
      fillColor: [34, 179, 193], 
      textColor: [255, 255, 255] 
    },
    styles: {
      textColor: [0, 0, 0], 
      fontSize: 7,
      cellWidth: 'wrap'
    }
  });

  // Add line before footer
  doc.setLineWidth(0.5);
  doc.setDrawColor(0); // Reset color to black
  doc.line(14, doc.internal.pageSize.getHeight() - 20, doc.internal.pageSize.getWidth() - 14, doc.internal.pageSize.getHeight() - 20);

  // Footer
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8); // Reduced font size for the footer
    doc.text(`Page ${i} of ${totalPages}`, doc.internal.pageSize.getWidth() / 2, doc.internal.pageSize.getHeight() - 15, { align: 'center' });
  }

  doc.autoPrint();
  window.open(doc.output('bloburl'), '_blank');
};

const handleExportExcel = () => {
  const filename = 'Staff_details.xlsx';
  const ws = XLSX.utils.json_to_sheet(staffData);
  const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
  const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });
  const excelLink = document.createElement('a');
  excelLink.href = URL.createObjectURL(data);
  excelLink.download = filename;
  excelLink.click();
};


  return (
    <div className="cust-container c mt-4">
      <Card>
        <Card.Header>
          <h1 className="staff-tblHeading mb-0">Staffs</h1>
          <h1 className="print" onClick={handlePrint} ><FontAwesomeIcon icon={faPrint} /></h1>          
          <h1 className="pdf" onClick={handleExportPDF}><FontAwesomeIcon icon={faFilePdf} /></h1>          
          <h1 className="excel" onClick={handleExportExcel}><FontAwesomeIcon icon={faFileCsv} /></h1>  

          <Link to="Staffs/Astaff">
            <Button className="add" variant="success" onClick={handleAdd}>
              Add
            </Button>
          </Link>
        </Card.Header>
        <Card.Body>
          <div className="table-responsive"ref={componentRef}>
            <table className="table table-hover table-light">
              <thead>
                <tr>
                  <th scope="col">Sl.No</th>
                  <th scope="col">Username</th>
                  <th scope="col">Staff Name</th>
                  <th scope="col">City</th>
                  <th scope="col">District</th>
                  <th scope="col">State</th>
                  <th scope="col">Phone</th>
                  <th scope="col">Date of Birth</th>
                  <th scope="col">Gender</th>
                  <th scope="col">Join Date</th>
                  <th scope="col">Role</th>
                  <th scope="col">Experience</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staffData.map((staff, index) => (                          
                  <tr key={staff.Staff_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{staff.username}</td>
                    <td>{`${staff.s_fname} ${staff.s_mname} ${staff.s_lname}`}</td>
                    <td>{staff.s_city}</td>
                    <td>{staff.s_dist}</td>
                    <td>{staff.s_state}</td>
                    <td>{staff.s_phone}</td>
                    <td>{formatDate(staff.s_dob)}</td>
                    <td>{staff.s_gender === 'M' ? 'Male' : (staff.s_gender === 'F' ? 'Female' : 'Others')}</td>
                    <td>{formatDate(staff.s_join)}</td> 
                    <td>{staff.s_role}</td>
                    <td>{staff.s_experience}</td>
                    <td>{staff.s_status ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(staff.staff_id)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Staff;
