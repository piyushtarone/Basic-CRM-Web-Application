import ExcelJS from "exceljs";

export const exportLeadsToExcel = async (leads, res) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("CRM Data");

  worksheet.columns = [
    { header: "Name", key: "name", width: 20 },
    { header: "Email", key: "email", width: 25 },
    { header: "Phone", key: "phone", width: 15 },
    { header: "Company", key: "company", width: 20 },
    { header: "Status", key: "status", width: 15 },
    { header: "Result", key: "result", width: 10 },
    { header: "Created At", key: "createdAt", width: 20 },
  ];

  leads.forEach((lead) => {
    worksheet.addRow({
      name: lead.name,
      email: lead.email || "",
      phone: lead.phone || "",
      company: lead.company || "",
      status: lead.status,
      result: lead.result || "",
      createdAt: new Date(lead.createdAt).toLocaleString(),
    });
  });

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=crm_data.xlsx"
  );

  await workbook.xlsx.write(res);
  res.end();
};
