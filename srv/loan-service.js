const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  const { Loans, LoanItems, Books, Members } = this.entities;

  this.after('READ', Loans, async (each, req) => {
    // If reading multiple records, handle array
    if (Array.isArray(each)) return Promise.all(each.map(loan => addReturnProgress(loan)));
    else return addReturnProgress(each);

    async function addReturnProgress(loan) {
      // Get items for this loan
      const items = await cds.run(
        SELECT.from(LoanItems).columns('returnDate').where({ loan_ID: loan.ID })
      );

      if (!items.length) {
        loan.returnProgress = 0;
        return loan;
      }

      const returned = items.filter(i => i.returnDate != null).length;
      loan.returnProgress = Math.round((returned / items.length) * 100);
      return loan;
    }
  });
});
