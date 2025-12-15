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

function Category() {
  const [categoryData, setCategoryData] = useState([]);
  const navigate = useNavigate();
  const componentRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Category');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setCategoryData(data.data);
      } catch (error) {
        console.error('Error fetching Category data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = (categoryId) => {
    console.log(`Edit category with ID: ${categoryId}`);
    navigate(`Category/Boats/Ucat/${categoryId}`);
  };

  const handleAdd = () => {
    console.log('Add new Category');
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
    const textWidth = doc.getStringUnitWidth('Category Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
    doc.text('Category Details', xOffset, 80); 
    doc.setTextColor(0); 
  
    // Table
    doc.autoTable({
      startY: 90, 
      head: [['Sl.No', 'Category', 'Description',  'Status']],
      body: categoryData.map((category, index) => [
        index + 1,
        category.cat_name,
        category.cat_desc,
        category.cat_status ? 'Active' : 'Inactive',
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
  
    doc.save('Category_details.pdf');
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
    const textWidth = doc.getStringUnitWidth('Category Details') * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.getWidth() - textWidth) / 2;
    doc.text('Category Details', xOffset, 80); 
    doc.setTextColor(0); 
  
    // Table
    doc.autoTable({
      startY: 90, 
      head: [['Sl.No', 'Category', 'Description',  'Status']],
      body: categoryData.map((category, index) => [
        index + 1,
        category.cat_name,
        category.cat_desc,
        category.cat_status ? 'Active' : 'Inactive',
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
    const filename = 'Category_data.xlsx';
    const ws = XLSX.utils.json_to_sheet(categoryData);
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
          <h1 className="cust-tblHeading mb-0">Category</h1>
          <h1 className="print" onClick={handlePrint} ><FontAwesomeIcon icon={faPrint} /></h1>          
          <h1 className="pdf" onClick={handleExportPDF}><FontAwesomeIcon icon={faFilePdf} /></h1>          
          <h1 className="excel" onClick={handleExportExcel}><FontAwesomeIcon icon={faFileCsv} /></h1>  


          <Link to="Category/Boats/Acat">
            <Button className="add" variant="success" onClick={handleAdd}>
              Add
            </Button>
          </Link>
        </Card.Header>
        <Card.Body>
          <div className="table-responsive">
            <table className="table table-hover table-light" ref={componentRef}>
              <thead>
                <tr>
                  <th scope="col">Sl.No</th>
                  <th scope="col">Category Name</th>
                  <th scope="col">Category Description</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categoryData.map((category, index) => (
                  <tr key={category.cat_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{category.cat_name}</td>
                    <td>{category.cat_desc}</td>
                    <td>{category.cat_status ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(category.cat_id)}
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

export default Category;
