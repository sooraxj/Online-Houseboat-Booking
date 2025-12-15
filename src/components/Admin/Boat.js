import React, { useState, useEffect ,useRef} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button } from 'react-bootstrap';
import './Customers.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faFilePdf, faFileCsv } from '@fortawesome/free-solid-svg-icons';
import * as XLSX from 'xlsx';
import { Document, Page, Text, View, StyleSheet, PDFViewer } from '@react-pdf/renderer';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

function Boat() {
  const [boatData, setBoatData] = useState([]);
  const navigate = useNavigate();
  const componentRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Boats');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setBoatData(data.data);
      } catch (error) {
        console.error('Error fetching Category data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = (boatId) => {
    console.log(`Edit category with ID: ${boatId}`);
    navigate(`Boats/Uboat/${boatId}`);
  };

  const handleAdd = () => {
    console.log('Add new boat');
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
    const textWidth = doc.getStringUnitWidth('Boat Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
    doc.text('Boat Details', xOffset, 80); 
    doc.setTextColor(0); 
  
    // Table
    doc.autoTable({
      startY: 90, 
      head: [['Sl.No', 'Category', 'Subcategory', 'Boat', 'Registration No', 'Status']],
      body: boatData.map((boat, index) => [
        index + 1,
        boat.cat_name,
        boat.subcat_name,
        boat.boat_name,
        boat.boat_reg_no,
        boat.boat_status ? 'Active' : 'Inactive',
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
  
    doc.save('Boat_details.pdf');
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
    const textWidth = doc.getStringUnitWidth('Boat Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
    doc.text('Boat Details', xOffset, 80); 
    doc.setTextColor(0); 
  
    // Table
    doc.autoTable({
      startY: 90, 
      head: [['Sl.No', 'Category', 'Subcategory', 'Boat', 'Registration No', 'Status']],
      body: boatData.map((boat, index) => [
        index + 1,
        boat.cat_name,
        boat.subcat_name,
        boat.boat_name,
        boat.boat_reg_no,
        boat.boat_status ? 'Active' : 'Inactive',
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
    const filename = 'Boat_data.xlsx';
    const ws = XLSX.utils.json_to_sheet(boatData);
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
          <h1 className="cust-tblHeading mb-0">Boats</h1>
          <h1 className="print" onClick={handlePrint} ><FontAwesomeIcon icon={faPrint} /></h1>          
          <h1 className="pdf" onClick={handleExportPDF}><FontAwesomeIcon icon={faFilePdf} /></h1>          
          <h1 className="excel" onClick={handleExportExcel}><FontAwesomeIcon icon={faFileCsv} /></h1>  


          <Link to="Boats/Aboat">
            <Button className="add" variant="success" onClick={handleAdd}>
              Add
            </Button>
          </Link>
        </Card.Header>
        <Card.Body>
          <div className="table-responsive" ref={componentRef}>
            <table className="table table-hover table-light">
              <thead>
                <tr>
                  <th scope="col">Sl.No</th>
                  <th scope="col">Category Name</th>
                  <th scope="col">Subcategory Name</th>
                  <th scope="col">Boat Name</th>
                  <th scope="col">Boat Registration no</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {boatData.map((boat, index) => (
                  <tr key={boat.boat_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{boat.cat_name}</td>
                    <td>{boat.subcat_name}</td>
                    <td>{boat.boat_name}</td>
                    <td>{boat.boat_reg_no}</td>
                    <td>{boat.boat_status ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(boat.boat_id)}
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

export default Boat;
