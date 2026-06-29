import React, { useRef } from "react";
import logo from "../assets/jmd.png";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function InvoicePrint() {
  const invoiceRef = useRef();

  const invoiceData = JSON.parse(
    localStorage.getItem("invoiceData")
  );

  if (!invoiceData) {
    return <h2>No Invoice Found</h2>;
  }

  const downloadPDF = async () => {
    const element = invoiceRef.current;

    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save(
      `${invoiceData.invoiceNo.replaceAll(
        "/",
        "_"
      )}.pdf`
    );
  };

  return (
    <>
      <div
        ref={invoiceRef}
        style={invoiceBox}
      >
        {/* Header */}
        <div style={header}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              src={logo}
              alt="Logo"
              style={logoStyle}
            />

            <div>
              <h1 style={companyName}>
                JMD Tech Solution
              </h1>

              <p style={smallText}>
                Gali 2/11, Mamura, Sector 66,
                Noida, Uttar Pradesh
              </p>

              <p style={smallText}>
                Mobile: +91 8979999049
              </p>

              <p style={smallText}>
                GSTIN: Not Applicable
              </p>
            </div>
          </div>

          <div style={invoiceBadge}>
            INVOICE
          </div>
        </div>

        {/* Bill To + Invoice Info */}
        <div style={infoRow}>
          <div style={billBox}>
            <h3 style={sectionTitle}>
              Bill To
            </h3>

            <p style={{ margin: "5px 0" }}>
              <strong>
                {invoiceData.customer}
              </strong>
            </p>

            <p style={smallText}>
              {invoiceData.customerAddress}
            </p>

            <p style={smallText}>
              Mobile:{" "}
              {invoiceData.customerPhone}
            </p>
          </div>

          <div style={invoiceInfoBox}>
            <p>
              <strong>Invoice No:</strong>
              <br />
              {invoiceData.invoiceNo}
            </p>

            <p>
              <strong>Date:</strong>
              <br />
              {invoiceData.invoiceDate
                ? new Date(invoiceData.invoiceDate).toLocaleDateString("en-IN")
                : new Date().toLocaleDateString("en-IN")}
            </p>
          </div>
        </div>

        {/* Items Table */}
        <table style={table}>
          <thead>
            <tr>
              <th style={tableHeader}>
                Item Description
              </th>
              <th style={tableHeader}>Qty</th>
              <th style={tableHeader}>Rate</th>
              <th style={tableHeader}>
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {invoiceData.items.map(
              (item, index) => (
                <tr key={index}>
                  <td style={tableCell}>
                    {item.product_name}
                  </td>

                  <td style={tableCell}>
                    {item.quantity}
                  </td>

                  <td style={tableCell}>
                    ₹{item.price}
                  </td>

                  <td style={tableCell}>
                    ₹
                    {Number(item.price) *
                      Number(item.quantity)}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>

        {/* Total */}
        <div style={totalBox}>
          <span>Total Cost</span>

          <strong>
            ₹{invoiceData.totalAmount}
          </strong>
        </div>

        {/* Notes */}
        <div style={notesBox}>
          <p>
            <strong>Note:</strong> One year
            warranty replacement or repair as per
            manufacturer. Service charge covered
            for one week.
          </p>

          <p>
            <strong>
              Terms & Conditions:
            </strong>
          </p>

          <ul>
            <li>
              Spare parts damaged, rusted or faulty
              due to misuse are chargeable.
            </li>

            <li>
              Replacement subject to manufacturer
              warranty.
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div style={footer}>
          <h4>
            Thank you for your business!
          </h4>

          <div style={signatureBox}>
            <strong>
              Digital Generated Invoice
            </strong>
            <br />
            No signature required
          </div>
        </div>
      </div>

      {/* Buttons outside invoiceRef */}
      <div
        className="no-print"
        style={buttonBox}
      >
        <button
          onClick={() => window.print()}
          style={printBtn}
        >
          Print Invoice
        </button>

        <button
          onClick={downloadPDF}
          style={downloadBtn}
        >
          Download PDF
        </button>
      </div>
    </>
  );
}

const invoiceBox = {
  maxWidth: "900px",
  margin: "20px auto",
  padding: "25px",
  fontFamily: "Arial",
  backgroundColor: "#fff",
  borderRadius: "10px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "3px solid #0d47a1",
  paddingBottom: "15px",
};

const logoStyle = {
  width: "110px",
  marginRight: "20px",
};

const companyName = {
  margin: 0,
  color: "#0d47a1",
  fontSize: "34px",
};

const smallText = {
  margin: "5px 0",
  color: "#333",
};

const invoiceBadge = {
  background: "#0d47a1",
  color: "white",
  padding: "10px 18px",
  borderRadius: "6px",
  fontWeight: "bold",
  letterSpacing: "1px",
};

const infoRow = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "25px",
  gap: "20px",
};

const billBox = {
  flex: 1,
  padding: "15px",
  background: "#f7faff",
  borderRadius: "8px",
  border: "1px solid #d6e4ff",
};

const invoiceInfoBox = {
  width: "220px",
  padding: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  background: "#fafafa",
};

const sectionTitle = {
  marginTop: 0,
  color: "#0d47a1",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "25px",
};

const tableHeader = {
  border: "1px solid #0d47a1",
  padding: "12px",
  background: "#0d47a1",
  color: "white",
};

const tableCell = {
  border: "1px solid #ccc",
  padding: "12px",
};

const totalBox = {
  marginTop: "20px",
  marginLeft: "auto",
  width: "260px",
  background: "#0d47a1",
  color: "white",
  padding: "15px",
  borderRadius: "8px",
  display: "flex",
  justifyContent: "space-between",
  fontSize: "20px",
};

const notesBox = {
  marginTop: "30px",
  padding: "15px",
  background: "#f9f9f9",
  borderRadius: "8px",
};

const footer = {
  marginTop: "50px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const signatureBox = {
  textAlign: "center",
  color: "#444",
};

const buttonBox = {
  maxWidth: "900px",
  margin: "10px auto 30px",
};

const printBtn = {
  padding: "10px 16px",
  border: "none",
  background: "#1976d2",
  color: "white",
  borderRadius: "6px",
  cursor: "pointer",
};

const downloadBtn = {
  ...printBtn,
  marginLeft: "10px",
  background: "#2e7d32",
};

export default InvoicePrint;