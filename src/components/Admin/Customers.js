import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faFilePdf, faFileCsv } from '@fortawesome/free-solid-svg-icons';
import { Card, Button } from 'react-bootstrap';
import './Customers.css';
import * as XLSX from 'xlsx';
import { Document, Page, Text, View, StyleSheet, PDFViewer } from '@react-pdf/renderer';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

function Customer() {
  const [customerData, setCustomerData] = useState([]);
  const navigate = useNavigate();
  const componentRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Customers');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setCustomerData(data.data);
      } catch (error) {
        console.error('Error fetching customer data:', error);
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

  const handleEdit = (customerId) => {
    console.log(`Edit customer with ID: ${customerId}`);
    navigate(`Customers/Ucust/${customerId}`);
  };

  const handleAdd = () => {
    console.log('Add new customer');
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
    logoImg.src = 'public/images/Aquaholic3.png'; 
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
    const textWidth = doc.getStringUnitWidth('Customer Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
    doc.text('Customer Details', xOffset, 80); 
    doc.setTextColor(0); 

    // Table
    doc.autoTable({
      startY: 90, 
      head: [['Sl.No', 'Username', 'Customer Name', 'City', 'District', 'State', 'Phone', 'Date of Birth', 'Gender', 'Registration Date']],
      body: customerData.map((customer, index) => [
        index + 1,
        customer.username,
        `${customer.c_fname} ${customer.c_mname} ${customer.c_lname}`,
        customer.c_city,
        customer.c_dist,
        customer.c_state,
        customer.c_phone,
        formatDate(customer.c_dob),
        customer.c_gender === 'M' ? 'Male' : (customer.c_gender === 'F' ? 'Female' : 'Others'),
        formatDate(customer.c_reg),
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
  
    doc.save('Customer_details.pdf');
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
    logoImg.src = 'public/images/Aquaholic3.png'; 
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
    const textWidth = doc.getStringUnitWidth('Customer Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
    doc.text('Customer Details', xOffset, 80); 
    doc.setTextColor(0); 

    // Table
    doc.autoTable({
      startY: 90, 
      head: [['Sl.No', 'Username', 'Customer Name', 'City', 'District', 'State', 'Phone', 'Date of Birth', 'Gender', 'Registration Date']],
      body: customerData.map((customer, index) => [
        index + 1,
        customer.username,
        `${customer.c_fname} ${customer.c_mname} ${customer.c_lname}`,
        customer.c_city,
        customer.c_dist,
        customer.c_state,
        customer.c_phone,
        formatDate(customer.c_dob),
        customer.c_gender === 'M' ? 'Male' : (customer.c_gender === 'F' ? 'Female' : 'Others'),
        formatDate(customer.c_reg),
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
    const filename = 'Customer_data.xlsx';
    const ws = XLSX.utils.json_to_sheet(customerData);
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
          <h1 className="cust-tblHeading mb-0">Customers</h1>
          <h1 className="print" onClick={handlePrint} ><FontAwesomeIcon icon={faPrint} /></h1>          
          <h1 className="pdf" onClick={handleExportPDF}><FontAwesomeIcon icon={faFilePdf} /></h1>          
          <h1 className="excel" onClick={handleExportExcel}><FontAwesomeIcon icon={faFileCsv} /></h1>  
          <Link to="Customers/Acust">
            <Button className="add" variant="success" onClick={handleAdd}>
              Add
            </Button>
          </Link>
          {/* <Button className="ml-2" onClick={handlePrint}>Print</Button> */}
              
      </Card.Header>
        <Card.Body>
          <div className="table-responsive" ref={componentRef}>
            <table className="table table-hover table-light">
              <thead>
                <tr>
                  <th scope="col">Sl.No</th>
                  <th scope="col">Username</th>
                  <th scope="col">Customer Name</th>
                  <th scope="col">City</th>
                  <th scope="col">District</th>
                  <th scope="col">State</th>
                  <th scope="col">Phone</th>
                  <th scope="col">Date of Birth</th>
                  <th scope="col">Gender</th>
                  <th scope="col">Registration Date</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customerData.map((customer, index) => (
                  <tr key={customer.Customer_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{customer.username}</td>
                    <td>{`${customer.c_fname} ${customer.c_mname} ${customer.c_lname}`}</td>
                    <td>{customer.c_city}</td>
                    <td>{customer.c_dist}</td>
                    <td>{customer.c_state}</td>
                    <td>{customer.c_phone}</td>
                    <td>{formatDate(customer.c_dob)}</td>
                    <td>{customer.c_gender === 'M' ? 'Male' : (customer.c_gender === 'F' ? 'Female' : 'Others')}</td>
                    <td>{formatDate(customer.c_reg)}</td>
                    <td>{customer.c_status ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(customer.customer_id)}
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

export default Customer;
